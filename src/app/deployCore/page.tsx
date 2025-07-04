import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "UE + gNB + 5G Core Page",
};

const deployCorePage = () => {
  return (
    <>
      <Breadcrumb pageName="UE + gNB + 5G Core"></Breadcrumb>
      <div>
        UE + gNB + 5G Core
      </div>
    </>
  );
};

export default deployCorePage;
