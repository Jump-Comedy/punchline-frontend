import RootLayout from "../../../../../layout";
import BarebonesLayout from "../../../../../../components/layout/barebones-layout";

export default function Layout({ children }: any) {
  return (
    <RootLayout>
      <BarebonesLayout>{children}</BarebonesLayout>
    </RootLayout>
  );
}
