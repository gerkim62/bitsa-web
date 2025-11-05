import { createResponsiveWrapper } from 'pushmodal'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Drawer, DrawerContent } from '@/components/ui/drawer'

const responsive = createResponsiveWrapper({
    desktop: {
        Wrapper: Dialog,
        Content: DialogContent,
    },
    mobile: {
        Wrapper: Drawer,
        Content: DrawerContent,
    },
    breakpoint: 640,
})

export const { Wrapper, Content } = responsive