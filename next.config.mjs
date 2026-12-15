/** 정적 사이트로 내보냅니다(out/ 폴더). Vercel, Netlify, AWS S3+CloudFront 어디든 올릴 수 있습니다. */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
