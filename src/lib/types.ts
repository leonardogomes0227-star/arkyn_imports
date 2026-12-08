export type Gender = 'masculino' | 'feminino' | 'unissex'
export type Category = 'masculino' | 'feminino' | 'splash' | 'skincare'

export interface Product {
  id: string
  name: string
  brand: string
  price: number
  stock: number
  category: Category
  gender: Gender
  family?: string
  notes?: string[]
  pyramid?: { top: string[]; heart: string[]; base: string[] } | null // pirâmide escolhida no painel (saída, corpo, fundo)
  tags?: string[] // perfil usado no quiz: doce, amadeirado, fresco, floral, especiado, intenso, dia, noite
  image?: string
  images?: string[] // fotos extras (galeria e troca no hover), quando o cadastro tiver
  active?: boolean // false = oculto na loja
  featured?: boolean
  old_price?: number | null // preço antigo (mostra riscado + % off)
  description?: string | null
  cost?: number | null // custo de compra (só painel)
}

export interface Settings {
  pyramids?: Record<string, { top: string[]; heart: string[]; base: string[] }> // pirâmides escolhidas no painel, por produto
  whatsapp: string
  pickupAddress: string
  freeShippingFrom: number
  announcement?: string
  heroTitle?: string
  installments: number // parcelas máximas no cartão (1 = sem parcelamento)
  shipping: { city: string; price: number }[]
  // Envio para fora da cidade (Correios/transportadora)
  bundleMinQty?: number // leve N itens... (0 = desligado)
  bundlePercent?: number // ...e ganhe X% de desconto
  welcomeCoupon?: string // código de primeira compra mostrado no checkout (o cupom é criado na aba Cupons)
  cnpj?: string // aparece no rodapé quando preenchido
  businessAddress?: string
  originCep?: string // CEP de onde sai o pedido
  freeShippingOutsideFrom?: number // 0 = sem frete grátis para fora
  shipHandlingFee?: number // embalagem/manuseio somado ao frete (R$)
  shipCarriers?: string // transportadoras liberadas, separadas por vírgula (ex.: correios, loggi). Vazio = todas
  itemWeightG?: number // peso médio de cada item embalado (g)
  shipRegions?: ShipRegion[] // tabela usada quando a consulta automática não está disponível
}

export interface ShipRegion { key: string; label: string; price: number; days: number }

export interface ShipOption { id: string; label: string; price: number; days: number; estimated?: boolean }
export interface ShipAddress { cep: string; street: string; number: string; complement: string; district: string; city: string; uf: string }
export interface ShipQuote {
  ok: boolean
  error?: string
  local?: string // CEP pertence a uma cidade com entrega local: nome da cidade
  address?: Partial<ShipAddress>
  options?: ShipOption[]
  estimated?: boolean // true = valores da tabela, não de consulta em tempo real
}

export interface CartItem { id: string; qty: number }
