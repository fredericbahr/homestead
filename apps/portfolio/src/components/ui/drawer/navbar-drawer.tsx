import { Button } from "@components/ui/button.tsx";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "@components/ui/drawer/drawer.tsx";

interface NavbarDrawerProps {
  children?: React.ReactNode;
  title: string;
}

export default function NavbarDrawer({ children, title }: NavbarDrawerProps) {
  return (
    <Drawer modal={false}>
      <DrawerTrigger asChild>
        <Button aria-label={title} className="w-full rounded-none px-4 py-6 hover:cursor-pointer" variant="ghost">
          <i aria-hidden="true" className="ph ph-list" />
        </Button>
      </DrawerTrigger>

      <DrawerContent className="px-4 py-4">
        <DrawerHeader>
          <DrawerTitle>{title}</DrawerTitle>
        </DrawerHeader>
        {children}
      </DrawerContent>
    </Drawer>
  );
}
