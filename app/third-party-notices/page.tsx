import type { Metadata } from "next";
import { SitePage } from "@/components/site/site-page";

export const metadata: Metadata = { title: "Third-party notices | Nexis" };

export default function ThirdPartyNotices() {
  return <SitePage title="Third-party notices">
    <p>The website source is MIT licensed. The Nexis desktop application is Apache-2.0 licensed and inspired by <a href="https://github.com/crynta/terax-ai">Terax</a> (Apache-2.0), whose notices it keeps. These are separate codebases.</p>
    <h2>Fonts</h2>
    <p>Geist and Geist Mono by Vercel, under the SIL Open Font License 1.1. The 3D lettering in the glass section uses a copy of Geist SemiBold served from this site.</p>
    <h2>Libraries</h2>
    <p><a href="https://threejs.org">three.js</a>, <a href="https://github.com/pmndrs/react-three-fiber">React Three Fiber</a> and <a href="https://github.com/pmndrs/drei">drei</a> (MIT), <a href="https://github.com/darkroomengineering/lenis">Lenis</a> (MIT) and <a href="https://motion.dev">Motion</a> (MIT). The liquid chrome shader includes the 3D simplex noise of Ian McEwan and Stefan Gustavson (MIT).</p>
    <p>Full license texts are retained in the dependency packages and their source repositories. The site does not claim ownership of those projects.</p>
  </SitePage>;
}
