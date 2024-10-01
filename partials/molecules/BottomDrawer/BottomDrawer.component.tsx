import { Drawer } from "vaul";
import styles from "./BottomDrawer.module.scss";

type BottomDrawerProps = {
  children: React.ReactNode;
  open: boolean;
  onRelease: () => void;
  onClose: () => void;
  //   onDrag: onDragProp;
  //   onOpenChange;
  //   children;
  //   shouldScaleBackground;
  //   snapPoints;
  //   nested;
  //   setBackgroundColorOnScale;
  //   closeThreshold;
  //   scrollLockTimeout;
  //   dismissible;
  //   handleOnly;
  //   fadeFromIndex;
  //   activeSnapPoint: activeSnapPointProp;
  //   setActiveSnapPoint: setActiveSnapPointProp;
  //   fixed;
  //   modal;
  //   noBodyStyles;
  //   direction;
  //   preventScrollRestoration;
  //   disablePreventScroll;
};

function BottomDrawer({ children, ...rest }: BottomDrawerProps) {
  return (
    <Drawer.Root {...rest}>
      {/* <Drawer.Trigger>Open</Drawer.Trigger> */}
      <Drawer.Portal>
        <Drawer.Content className={styles.bottomDrawerContainer}>
          <Drawer.Handle className={styles.bottomDrawerContainer__handle} />
          {children}
        </Drawer.Content>
        <Drawer.Overlay />
      </Drawer.Portal>
    </Drawer.Root>
  );
}

export default BottomDrawer;
