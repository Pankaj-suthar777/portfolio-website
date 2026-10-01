import Script from "next/script";

const VideoServiceDeskScript = () => (
  <Script
    src="https://cdn.videoservicedesk.com/vsd-dev02.js"
    strategy="afterInteractive"
    data-token="cafwmz"
  />
);

export default VideoServiceDeskScript;
