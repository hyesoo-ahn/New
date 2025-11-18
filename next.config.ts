/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',  // 정적 HTML로 export
  images: {
    unoptimized: true,  // S3는 이미지 최적화 미지원
  },
  trailingSlash: true,  // URL 끝에 / 추가 (선택)
}

module.exports = nextConfig