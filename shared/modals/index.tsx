import AuthModal from './auth-modal'
import { Wrapper } from './dynamic'
import { createPushModal } from 'pushmodal'

export const {
  pushModal,
  popModal,
  popAllModals,
  replaceWithModal,
  useOnPushModal,
  onPushModal,
  ModalProvider
} = createPushModal({
  modals: {
    AuthModal: {
      Wrapper,
      Component: AuthModal
    }
  },
})