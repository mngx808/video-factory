import React from "react";
import { AbsoluteFill } from "remotion";
import { InvestmentEp1New } from "./scenes/InvestmentEp1New";
import { InvestmentEp2New } from "./scenes/InvestmentEp2New";
import { InvestmentEp3New } from "./scenes/InvestmentEp3New";
import { InvestmentEp4New } from "./scenes/InvestmentEp4New";
import { InvestmentEp5New } from "./scenes/InvestmentEp5New";
import { InvestmentEp6New } from "./scenes/InvestmentEp6New";

export const InvestmentCourseNew = () => (
  <AbsoluteFill style={{ backgroundColor: "#11114A", direction: "rtl" }}>
    <InvestmentEp1New />
    {/* <InvestmentEp2New /> */}
    {/* <InvestmentEp3New /> */}
    {/* <InvestmentEp4New /> */}
    {/* <InvestmentEp5New /> */}
    {/* <InvestmentEp6New /> */}
  </AbsoluteFill>
);

InvestmentCourseNew.width = 720;
InvestmentCourseNew.height = 900;
InvestmentCourseNew.fps = 30;
InvestmentCourseNew.durationInFrames = 16200;
InvestmentCourseNew.getDuration = () => 540;

export default InvestmentCourseNew;