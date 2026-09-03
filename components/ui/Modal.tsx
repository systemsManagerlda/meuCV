'use client'

import { Modal as HeroModal, Button } from '@heroui/react'

interface CustomModalProps {
  title?: string
  children: React.ReactNode
  isOpen?: boolean
  onOpenChange?: (isOpen: boolean) => void
  onConfirm?: () => void
  confirmText?: string
  cancelText?: string
  confirmColor?: 'primary' | 'danger' | 'warning' | 'success'
  isLoading?: boolean
}

export function Modal({
  title, children, isOpen = false, onOpenChange, onConfirm,
  confirmText = 'Confirmar', cancelText = 'Cancelar',
  confirmColor = 'primary', isLoading = false,
}: CustomModalProps) {
  return (
    <HeroModal>
      <HeroModal.Backdrop
        isOpen={isOpen}
        onOpenChange={onOpenChange}
      >
        <HeroModal.Container>
          <HeroModal.Dialog className="max-w-md">
            <HeroModal.CloseTrigger />

            {title && (
              <HeroModal.Header>
                <HeroModal.Heading>{title}</HeroModal.Heading>
              </HeroModal.Header>
            )}

            <HeroModal.Body>{children}</HeroModal.Body>

            <HeroModal.Footer>
              <Button
                variant="ghost"
                onPress={() => onOpenChange?.(false)}
                isDisabled={isLoading}
              >
                {cancelText}
              </Button>

              {onConfirm && (
                <Button
                  variant={confirmColor === 'success' || confirmColor === 'warning' ? 'secondary' : confirmColor}
                  onPress={onConfirm}
                  isDisabled={isLoading}
                >
                  {isLoading ? 'A processar...' : confirmText}
                </Button>
              )}
            </HeroModal.Footer>
          </HeroModal.Dialog>
        </HeroModal.Container>
      </HeroModal.Backdrop>
    </HeroModal>
  )
}
