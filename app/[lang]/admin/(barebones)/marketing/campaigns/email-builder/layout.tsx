import BarebonesLayout from "@components/layout/barebones-layout";
import RootWrapper from "@components/root-wrapper";

export default async function Layout({ children }: any) {
  return (
    <RootWrapper>
      <BarebonesLayout>{children}</BarebonesLayout>
    </RootWrapper>
  );
}
