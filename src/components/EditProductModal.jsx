import ProductForm from "./ProductForm"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogDescription,
  DialogTitle
} from "@/components/ui/dialog"

export default function EditProductModal({
  isOpen,
  onClose,
  product,
  onSubmit,
  businessType,
  categories,
  onDelete
}) {


  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <DialogContent className="max-w-lg">

        <DialogHeader>
          <DialogTitle>
            Editar {product?.name || ""}
          </DialogTitle>

          <DialogDescription className={"text-gray-500"}>
            Modificá los datos del producto y guardá los cambios.
          </DialogDescription>
        </DialogHeader>

        <ProductForm
          businessType={businessType}
          onSubmit={onSubmit}
          initialData={product}
          onCancel={onClose}
          categories={categories}
          onDelete={onDelete}
        />

      </DialogContent>
    </Dialog>
  )
}