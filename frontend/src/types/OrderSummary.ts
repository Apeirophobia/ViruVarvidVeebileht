export type OrderStatus = 'new' | 'contacted' | 'agreed' | 'done' | 'cancelled'

//getall
export interface OrderSummary {
    OrderID: string
    Description: string | null
    Status: OrderStatus
    Price: string | number | null
}

//getbyid/modifybyid
export interface Order extends OrderSummary {
    OrderedAt: string
}

//create/update
export interface OrderInput {
    Description: string
    Status: OrderStatus
    Price?: number | null
}