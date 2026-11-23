
import { useState } from "react";
import Slider from "../Components/Slider";
import NowShowing from "../Components/NowShowing";
import ComingSoon from "../Components/ComingSoon";

function Home() {
  return (
    <>
      <Slider />
      <NowShowing />
      <ComingSoon />
    </>
  );
}

export default Home;
