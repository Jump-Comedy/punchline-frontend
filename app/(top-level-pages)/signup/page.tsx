import { Metadata } from "next";
import SignUp from "../../../components/sign-up";

export default function Page() {
  return <SignUp />;
}

export const metadata: Metadata = {
  title: "Sign Up | Jump Comedy",
  description: "Sign Up for Jump Comedy",
};
