/**
 * Left panel menu is rendered here
 * Covers -> Tenant Settings, Stream Page
 */
import Menu from "@atomic/organism/Sidemenu/Sidemenu.component";
import styles from "./layout.module.scss";
import { GET_MY_SPACES } from "@graphql/space.graphql";
import { getClient } from "library/apollo/server";
import PanelProvider from "context/Panel.context";

interface SpaceLayoutProps {
  params: Params;
  children: React.ReactNode;
}
async function MainLayout(props: SpaceLayoutProps) {
  const { children, params } = props;
  const { space } = params;
  const isHome = space === "home";

  const client = getClient();
  const { data: mySpaces } = await client.query({
    query: GET_MY_SPACES,
  });
  return (
    <PanelProvider>
      <div className={styles.container}>
        <Menu
          isHome={isHome}
          params={params}
          spaces={mySpaces["getMySpaces"]}
          archives={[]}
        />
        {children}
      </div>
    </PanelProvider>
  );
}

export default MainLayout;
