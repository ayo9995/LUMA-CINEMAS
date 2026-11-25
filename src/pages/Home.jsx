import { useState } from "react";
import Slider from "../Components/home/Slider";
import NowShowing from "../Components/home/NowShowing";
import ComingSoon from "../Components/home/ComingSoon";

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
