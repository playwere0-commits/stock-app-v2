import { useState, useEffect, useRef } from "react"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function SalesModal({
  isOpen,
  onClose,
  product,
  account,
  supabase,
  onSaleSuccess
}) {

  const [quantity, setQuantity] = useState("")
  const [loading, setLoading] = useState(false)

  const inputRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setQuantity("")
      setTimeout(() => {
        inputRef.current?.focus()
      }, 0)
    }
  }, [isOpen])

  if (!product) return null

  const handleConfirm = async () => {
    const qty = Number(quantity)

    if (!qty || qty <= 0) {
      onClose()
      return
    }

    setLoading(true)

    const { error } = await supabase.rpc("sell_product", {
      p_account_id: account.id,
      p_product_id: product.id,
      p_quantity: qty
    })

    if (error) {
      alert(error.message)
      setLoading(false)
      return
    }

    onSaleSuccess()
    onClose()
    setQuantity("")
    setLoading(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleConfirm()
    if (e.key === "Escape") onClose()
  }

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <DialogContent className="space-y-4">

        <DialogHeader>
    <DialogTitle>
      Vender {product?.name || ""}
    </DialogTitle>

    <DialogDescription>
      {product
        ? `Stock disponible: ${product.stock}`
        : "Cargando..."}
    </DialogDescription>
  </DialogHeader>

        <Input
          ref={inputRef}
          type="number"
          min="1"
          max={product.stock}
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Cantidad"
        />

        <div className="flex gap-2 pt-2">
          <Button onClick={handleConfirm} disabled={loading}>
            {loading ? "Procesando..." : "Confirmar"}
          </Button>

          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
        </div>

      </DialogContent>
    </Dialog>
  )
}