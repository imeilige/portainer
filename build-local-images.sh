#!/usr/bin/env bash
set -euo pipefail

# 一键本地构建 Portainer CE 双架构 Docker 镜像并导出 tar 包。
# 用法：./build-local-images.sh
# 环境要求：Node 22、pnpm、Go、带 buildx 的 Docker。

cd "$(dirname "$0")"

VERSION="${PORTAINER_VERSION:-2.45.4}"
TAG_PREFIX="portainer/portainer-ce"
OUT_DIR="dist/images"

for cmd in node pnpm go docker; do
  if ! command -v "$cmd" >/dev/null 2>&1; then
    echo "缺少依赖命令：$cmd" >&2
    exit 1
  fi
done

# 1. 安装前端依赖（锁文件缺 pnpmfileChecksum，需忽略 pnpmfile）
echo "==> [1/5] pnpm install"
pnpm install --frozen-lockfile --ignore-pnpmfile --reporter=append-only

# 2. 构建生产前端（translations -> dist/public/locales）
echo "==> [2/5] 构建生产前端"
NODE_OPTIONS=--max-old-space-size=8192 CI=true make build-client ENV=production

export SKIP_GO_GET=true
export BUILDNUMBER=local
export GOFLAGS='-mod=readonly -p=6'

# 3. ARM64 后端 + 镜像（dist/portainer 会按平台覆盖，二进制与镜像需成对执行）
echo "==> [3/5] 构建 linux/arm64 后端与镜像"
CONTAINER_IMAGE_TAG="${VERSION}-local-arm64" ./build/build_binary.sh linux arm64
docker buildx build --load --platform linux/arm64 \
  -t "${TAG_PREFIX}:${VERSION}-local-arm64" \
  -f build/linux/Dockerfile .

# 4. AMD64 后端 + 镜像
echo "==> [4/5] 构建 linux/amd64 后端与镜像"
CONTAINER_IMAGE_TAG="${VERSION}-local-amd64" ./build/build_binary.sh linux amd64
docker buildx build --load --platform linux/amd64 \
  -t "${TAG_PREFIX}:${VERSION}-local-amd64" \
  -f build/linux/Dockerfile .

# 5. 导出两架构 tar 包并生成校验
echo "==> [5/5] 导出镜像包"
mkdir -p "${OUT_DIR}"
docker save "${TAG_PREFIX}:${VERSION}-local-arm64" | gzip > "${OUT_DIR}/portainer-ce-${VERSION}-local-linux-arm64.tar.gz"
docker save "${TAG_PREFIX}:${VERSION}-local-amd64" | gzip > "${OUT_DIR}/portainer-ce-${VERSION}-local-linux-amd64.tar.gz"
(
  cd "${OUT_DIR}"
  shasum -a 256 \
    "portainer-ce-${VERSION}-local-linux-arm64.tar.gz" \
    "portainer-ce-${VERSION}-local-linux-amd64.tar.gz" \
    > SHA256SUMS
)

echo
echo "完成。镜像："
echo "  ${TAG_PREFIX}:${VERSION}-local-arm64"
echo "  ${TAG_PREFIX}:${VERSION}-local-amd64"
echo "导出包目录：${OUT_DIR}"
