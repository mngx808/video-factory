import React, { useEffect, useState } from "react";
import { Composition, delayRender, continueRender, staticFile } from "remotion";
import { Lesson3ModernLight } from "./scenes/Lesson3ModernLight";
import { MotionLibShowcase } from "./scenes/MotionLibShowcase";
import { DbVideo01Light } from "./scenes/DbVideo01Light";
import { DbVideo02Light } from "./scenes/DbVideo02Light";
import { DbVideo03Light } from "./scenes/DbVideo03Light";
import { DbVideo04Light } from "./scenes/DbVideo04Light";
import { SdVideo01Light } from "./scenes/SdVideo01Light";
import { SdVideo02Light } from "./scenes/SdVideo02Light";
import { SdVideo03Light } from "./scenes/SdVideo03Light";
import { SdVideo04Light } from "./scenes/SdVideo04Light";
import { SdVideo05Light } from "./scenes/SdVideo05Light";
import { B2bMihwarAd } from "./scenes/B2bMihwarAd";
import { DEFAULT_B2B_AD_VARIANT } from "./scenes/b2bAdTheme";
import { AutomationAdEg } from "./scenes/AutomationAdEg";
import { StickerKitShowcase } from "./scenes/StickerKitShowcase";
import { DemoV31MinLight } from "./scenes/DemoV31MinLight";
import { PyDictVsList1MinLight } from "./scenes/PyDictVsList1MinLight";
import { PyListVsTuple1MinLight } from "./scenes/PyListVsTuple1MinLight";
import { PySetVsList1MinLight } from "./scenes/PySetVsList1MinLight";
import { InvPrinciplesLight } from "./scenes/InvPrinciplesLight";
import { InvestmentEp1Light } from "./scenes/InvestmentEp1Light";
import { InvestmentEp2Light } from "./scenes/InvestmentEp2Light";
import { InvestmentEp3Light } from "./scenes/InvestmentEp3Light";
import { InvestmentEp4Light } from "./scenes/InvestmentEp4Light";
import { InvestmentEp5Light } from "./scenes/InvestmentEp5Light";
import { InvestmentEp6Light } from "./scenes/InvestmentEp6Light";
import { InvestmentStyleDemo } from "./scenes/InvestmentStyleDemo";
import { InvestmentEp1New } from "./scenes/InvestmentEp1New";
import { InvestmentEp2New } from "./scenes/InvestmentEp2New";
import { InvestmentEp3New } from "./scenes/InvestmentEp3New";
import { InvestmentEp4New } from "./scenes/InvestmentEp4New";
import { InvestmentEp5New } from "./scenes/InvestmentEp5New";
import { InvestmentEp6New } from "./scenes/InvestmentEp6New";
import { FinalInvPart1 } from "./scenes/FinalInvPart1";
import { FinalInvPart2 } from "./scenes/FinalInvPart2";
import { FinalInvPart3 } from "./scenes/FinalInvPart3";
import { FinalInvPart4 } from "./scenes/FinalInvPart4";
import { Click60sCommercial } from "./scenes/Click60sCommercial";
import timings from "./timings.json";

const clickTotalFrames =
  timings &&
  timings.fps === 30 &&
  timings.scenes &&
  timings.scenes.scene6 &&
  !timings.scenes.scene7 &&
  typeof timings.totalFrames === "number"
    ? timings.totalFrames
    : 1290;

export const RemotionRoot = () => {
  const [handle] = useState(() => delayRender("Loading local Cairo fonts"));

  useEffect(() => {
    let done = false;
    const finish = () => {
      if (!done) {
        done = true;
        continueRender(handle);
      }
    };
    const timer = setTimeout(finish, 6000);

    const styleId = "local-cairo-fonts";
    if (!document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      style.textContent = `
        @font-face {
          font-family: "CairoLocal";
          src: url("${staticFile("fonts/Cairo-Regular.ttf")}") format("truetype");
          font-weight: 400;
          font-style: normal;
        }
        @font-face {
          font-family: "CairoLocal";
          src: url("${staticFile("fonts/Cairo-Bold.ttf")}") format("truetype");
          font-weight: 700;
          font-style: normal;
        }
        @font-face {
          font-family: "CairoLocal";
          src: url("${staticFile("fonts/Cairo-Black.ttf")}") format("truetype");
          font-weight: 900;
          font-style: normal;
        }
      `;
      document.head.appendChild(style);
    }

    Promise.all([
      document.fonts.load("400 18px CairoLocal"),
      document.fonts.load("700 22px CairoLocal"),
      document.fonts.load("900 32px CairoLocal"),
    ])
      .then(() => document.fonts.ready)
      .then(() => {
        clearTimeout(timer);
        finish();
      })
      .catch(() => {
        clearTimeout(timer);
        finish();
      });

    return () => clearTimeout(timer);
  }, [handle]);

  return (
    <>
      <Composition
        id="Lesson3Light4x5"
        component={Lesson3ModernLight}
        durationInFrames={timings.totalFrames}
        fps={timings.fps}
        width={timings.width || 720}
        height={timings.height || 900}
      />
      <Composition
        id="MotionLibShowcase"
        component={MotionLibShowcase}
        durationInFrames={240}
        fps={24}
        width={720}
        height={900}
      />
      <Composition
        id="DbVideo01Light4x5"
        component={DbVideo01Light}
        durationInFrames={timings.totalFrames || 240}
        fps={timings.fps || 24}
        width={timings.width || 720}
        height={timings.height || 900}
      />
      <Composition
        id="DbVideo02Light4x5"
        component={DbVideo02Light}
        durationInFrames={timings.totalFrames || 240}
        fps={timings.fps || 24}
        width={timings.width || 720}
        height={timings.height || 900}
      />
      <Composition
        id="DbVideo03Light4x5"
        component={DbVideo03Light}
        durationInFrames={timings.totalFrames || 240}
        fps={timings.fps || 24}
        width={timings.width || 720}
        height={timings.height || 900}
      />
      <Composition
        id="DbVideo04Light4x5"
        component={DbVideo04Light}
        durationInFrames={timings.totalFrames || 240}
        fps={timings.fps || 24}
        width={timings.width || 720}
        height={timings.height || 900}
      />
      <Composition
        id="SdVideo01Light4x5"
        component={SdVideo01Light}
        durationInFrames={timings.totalFrames || 240}
        fps={timings.fps || 24}
        width={timings.width || 720}
        height={timings.height || 900}
      />
      <Composition
        id="SdVideo02Light4x5"
        component={SdVideo02Light}
        durationInFrames={timings.totalFrames || 240}
        fps={timings.fps || 24}
        width={timings.width || 720}
        height={timings.height || 900}
      />
      <Composition
        id="SdVideo03Light4x5"
        component={SdVideo03Light}
        durationInFrames={timings.totalFrames || 240}
        fps={timings.fps || 24}
        width={timings.width || 720}
        height={timings.height || 900}
      />
      <Composition
        id="SdVideo04Light4x5"
        component={SdVideo04Light}
        durationInFrames={timings.totalFrames || 240}
        fps={timings.fps || 24}
        width={timings.width || 720}
        height={timings.height || 900}
      />
      <Composition
        id="SdVideo05Light4x5"
        component={SdVideo05Light}
        durationInFrames={timings.totalFrames || 240}
        fps={timings.fps || 24}
        width={timings.width || 720}
        height={timings.height || 900}
      />
      <Composition
        id="B2bMihwarAd4x5"
        component={B2bMihwarAd}
        durationInFrames={timings.totalFrames || 1380}
        fps={timings.fps || 24}
        width={1080}
        height={1350}
        defaultProps={{ variant: DEFAULT_B2B_AD_VARIANT }}
      />
      <Composition
        id="AutomationAdEg4x5"
        component={AutomationAdEg}
        durationInFrames={timings.totalFrames || 1760}
        fps={timings.fps || 30}
        width={720}
        height={900}
      />
      <Composition
        id="StickerKitShowcase"
        component={StickerKitShowcase}
        durationInFrames={300}
        fps={30}
        width={720}
        height={900}
      />
      <Composition
        id="DemoV31MinLight4x5"
        component={DemoV31MinLight}
        durationInFrames={timings.totalFrames || 1800}
        fps={timings.fps || 30}
        width={timings.width || 720}
        height={timings.height || 900}
      />
      <Composition
        id="PyDictVsList1MinLight4x5"
        component={PyDictVsList1MinLight}
        durationInFrames={timings.totalFrames || 2602}
        fps={timings.fps || 30}
        width={timings.width || 720}
        height={timings.height || 900}
      />
      <Composition
        id="PyListVsTuple1MinLight4x5"
        component={PyListVsTuple1MinLight}
        durationInFrames={timings.totalFrames || 1865}
        fps={timings.fps || 30}
        width={timings.width || 720}
        height={timings.height || 900}
      />
      <Composition
        id="PySetVsList1MinLight4x5"
        component={PySetVsList1MinLight}
        durationInFrames={timings.totalFrames || 1953}
        fps={timings.fps || 30}
        width={timings.width || 720}
        height={timings.height || 900}
      />
      <Composition
        id="InvPrinciplesLight4x5"
        component={InvPrinciplesLight}
        durationInFrames={timings.totalFrames || 17827}
        fps={timings.fps || 30}
        width={timings.width || 720}
        height={timings.height || 900}
      />
      <Composition
        id="InvestmentEp1Light4x5"
        component={InvestmentEp1Light}
        durationInFrames={timings.totalFrames || 17019}
        fps={timings.fps || 30}
        width={timings.width || 720}
        height={timings.height || 900}
      />
      <Composition
        id="InvestmentEp2Light4x5"
        component={InvestmentEp2Light}
        durationInFrames={timings.totalFrames || 19213}
        fps={timings.fps || 30}
        width={timings.width || 720}
        height={timings.height || 900}
      />
      <Composition
        id="InvestmentEp3Light4x5"
        component={InvestmentEp3Light}
        durationInFrames={timings.totalFrames || 24448}
        fps={timings.fps || 30}
        width={timings.width || 720}
        height={timings.height || 900}
      />
      <Composition
        id="InvestmentEp4Light4x5"
        component={InvestmentEp4Light}
        durationInFrames={timings.totalFrames || 25129}
        fps={timings.fps || 30}
        width={timings.width || 720}
        height={timings.height || 900}
      />
      <Composition
        id="InvestmentEp5Light4x5"
        component={InvestmentEp5Light}
        durationInFrames={timings.totalFrames || 23674}
        fps={timings.fps || 30}
        width={timings.width || 720}
        height={timings.height || 900}
      />
      <Composition
        id="InvestmentEp6Light4x5"
        component={InvestmentEp6Light}
        durationInFrames={timings.totalFrames || 21561}
        fps={timings.fps || 30}
        width={timings.width || 720}
        height={timings.height || 900}
      />
      <Composition
        id="InvestmentStyleDemo"
        component={InvestmentStyleDemo}
        durationInFrames={3600}
        fps={30}
        width={720}
        height={900}
      />
      <Composition
        id="InvestmentEp1New"
        component={InvestmentEp1New}
        durationInFrames={timings.totalFrames || 16200}
        fps={30}
        width={720}
        height={900}
      />
      <Composition
        id="InvestmentEp2New"
        component={InvestmentEp2New}
        durationInFrames={timings.totalFrames || 16200}
        fps={30}
        width={720}
        height={900}
      />
      <Composition
        id="InvestmentEp3New"
        component={InvestmentEp3New}
        durationInFrames={timings.totalFrames || 16200}
        fps={30}
        width={720}
        height={900}
      />
      <Composition
        id="InvestmentEp4New"
        component={InvestmentEp4New}
        durationInFrames={timings.totalFrames || 16200}
        fps={30}
        width={720}
        height={900}
      />
      <Composition
        id="InvestmentEp5New"
        component={InvestmentEp5New}
        durationInFrames={timings.totalFrames || 16200}
        fps={30}
        width={720}
        height={900}
      />
      <Composition
        id="InvestmentEp6New"
        component={InvestmentEp6New}
        durationInFrames={timings.totalFrames || 16200}
        fps={30}
        width={720}
        height={900}
      />
      <Composition
        id="FinalInvPart1"
        component={FinalInvPart1}
        durationInFrames={timings.totalFrames || 16200}
        fps={30}
        width={720}
        height={900}
      />
      <Composition
        id="FinalInvPart2"
        component={FinalInvPart2}
        durationInFrames={timings.totalFrames || 16200}
        fps={30}
        width={720}
        height={900}
      />
      <Composition
        id="FinalInvPart3"
        component={FinalInvPart3}
        durationInFrames={timings.totalFrames || 16200}
        fps={30}
        width={720}
        height={900}
      />
      <Composition
        id="FinalInvPart4"
        component={FinalInvPart4}
        durationInFrames={timings.totalFrames || 16200}
        fps={30}
        width={720}
        height={900}
      />
      <Composition
        id="Click_60s_Commercial"
        component={Click60sCommercial}
        durationInFrames={clickTotalFrames}
        fps={30}
        width={720}
        height={1280}
      />
    </>
  );
};