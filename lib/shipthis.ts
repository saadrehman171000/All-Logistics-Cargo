export interface ShipThisShipment {
  job_id: string
  customer_name: string
  contact_person: string
  shipment_name: string
  status: string
  origin: any
  destination: any
  shipment_type: 'land' | 'air' | 'sea'
}

export interface ShipThisApiResponse {
  success: boolean
  shipment?: ShipThisShipment
  data?: {
    items: ShipThisShipment[]
    pagination: {
      count: number
      page: number
      pages: number
      size: number
    }
  }
  error?: string
}

/**
 * Fetch shipment data from ShipThis API
 * @param shipmentType - Type of shipment (land, air, sea)
 * @param jobId - Optional job ID to fetch specific shipment
 * @returns Promise with shipment data or error
 */
export async function fetchShipment(shipmentType: 'land' | 'air' | 'sea', jobId?: string): Promise<ShipThisApiResponse> {
  try {
    const endpointMap = {
      land: '/api/shipthis/land-shipments',
      air: '/api/shipthis/air-shipments',
      sea: '/api/shipthis/sea-shipments'
    }

    const url = new URL(endpointMap[shipmentType], window.location.origin)
    if (jobId) {
      url.searchParams.set('job_id', jobId)
    }

    const response = await fetch(url.toString())
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`)
    }

    return await response.json()
  } catch (error) {
    console.error(`Error fetching ${shipmentType} shipment:`, error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred'
    }
  }
}

/**
 * Legacy function for backward compatibility
 * @deprecated Use fetchShipment('land', jobId) instead
 */
export async function fetchLandShipment(jobId?: string): Promise<ShipThisApiResponse> {
  return fetchShipment('land', jobId)
}

/**
 * Convert ShipThis shipment status to tracking timeline
 * @param shipment - ShipThis shipment data
 * @returns Tracking timeline data
 */
export function convertShipmentToTimeline(shipment: ShipThisShipment) {
  const statusMap: Record<string, { 
    stage: number
    description: string
    completed: boolean
    current?: boolean
  }> = {
    'opened': { stage: 1, description: 'Order received and opened', completed: true },
    'confirmed': { stage: 2, description: 'Shipment confirmed', completed: true },
    'in_transit': { stage: 3, description: 'In transit', completed: true, current: true },
    'delivered': { stage: 4, description: 'Delivered successfully', completed: true },
    'cancelled': { stage: 0, description: 'Shipment cancelled', completed: false },
  }

  const currentStatus = statusMap[shipment.status] || statusMap['opened']

  return {
    trackingNumber: shipment.job_id,
    status: shipment.status,
    customerName: shipment.customer_name,
    shipmentName: shipment.shipment_name,
    origin: typeof shipment.origin === 'object' && shipment.origin !== null 
      ? (shipment.origin.name || shipment.origin.address || "Origin Location")
      : shipment.origin || "Origin Location",
    destination: typeof shipment.destination === 'object' && shipment.destination !== null
      ? (shipment.destination.name || shipment.destination.address || "Destination Location") 
      : shipment.destination || "Destination Location",
    currentStage: currentStatus.stage,
    isCompleted: currentStatus.completed,
    isCurrent: currentStatus.current || false,
    description: currentStatus.description,
  }
}

