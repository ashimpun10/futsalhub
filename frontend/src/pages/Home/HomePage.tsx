import type { JSX } from "react";
import TopRated from "./TopRated";
import UpperPart from "./UpperPart";

export default function HomePage(): JSX.Element {
  return (
    <>
      <UpperPart />
      <TopRated />
    </>
  );
}
