import Layout from "../store/layout";
import RootLayout from "../layout";
export default function MyLayout({ children }: any) {
  return (
    <RootLayout>
      <Layout>{children}</Layout>
    </RootLayout>
  );
}
