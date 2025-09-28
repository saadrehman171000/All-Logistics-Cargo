import { type NextRequest, NextResponse } from "next/server"

interface ShipThisAirShipment {
  _id: { $oid: string }
  job_id: string
  customer_name: {
    _id: { $oid: string }
    company: {
      name: string
      is_agent: boolean
    }
    primary_contact_person: {
      name: string
      email: string
      enable_portal_access: boolean
      first_name: string
      last_name: string
      additional_emails: string[]
    }
    currency: {
      _id: { $oid: string }
      name: string
      _cls_: string
      __display: string
    }
    _cls_: string
    __cache: any
    __warn: boolean
    __display: string
    __sub_display: string | null
  }
  shipment_name: string
  origin: any
  destination: any
  shipment_status: string
  _cls_: string
  _operation: {
    edit: boolean
    delete: boolean
  }
}

interface ShipThisApiResponse {
  success: boolean
  data: {
    items: ShipThisAirShipment[]
    pagination: {
      count: number
      page: number
      pages: number
      size: number
    }
    multi_sort: Array<{
      sort_by: string
      sort_order: string
    }>
    permissions: {
      read: boolean
      write: boolean
      edit: boolean
      delete: boolean
    }
    disable_add: boolean
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const jobId = searchParams.get('job_id')

    // Get environment variables
    const apiKey = process.env.SHIPTHIS_X_API_KEY
    const location = process.env.SHIPTHIS_LOCATION
    const organisation = process.env.SHIPTHIS_ORGANISATION
    const region = process.env.SHIPTHIS_REGION
    const usertype = process.env.SHIPTHIS_USER_TYPE

    if (!apiKey) {
      return NextResponse.json(
        { error: "ShipThis API key not configured" },
        { status: 500 }
      )
    }

    // Prepare headers
    const headers: Record<string, string> = {
      'x-api-key': apiKey,
      'Accept': 'application/json',
    }

    // Add optional headers if they exist in environment
    if (location) headers['location'] = location
    if (organisation) headers['organisation'] = organisation
    if (region) headers['region'] = region
    if (usertype) headers['usertype'] = usertype

    console.log('Fetching air shipments from ShipThis API...')
    
    // Fetch data from ShipThis API
    const response = await fetch('https://api.shipthis.co/api/v3/incollection/air_shipment', {
      method: 'GET',
      headers,
    })

    if (!response.ok) {
      console.error('ShipThis API error:', response.status, response.statusText)
      return NextResponse.json(
        { error: `ShipThis API error: ${response.status} ${response.statusText}` },
        { status: response.status }
      )
    }

    const data: ShipThisApiResponse = await response.json()
    console.log('ShipThis Air API response data:', data)

    if (!data.success) {
      return NextResponse.json(
        { error: "ShipThis API returned unsuccessful response" },
        { status: 400 }
      )
    }

    // If job_id is provided, filter for specific shipment
    if (jobId) {
      const shipment = data.data.items.find(item => item.job_id === jobId)
      
      if (!shipment) {
        return NextResponse.json(
          { error: `Air shipment with job_id ${jobId} not found` },
          { status: 404 }
        )
      }

      return NextResponse.json({
        success: true,
        shipment: {
          job_id: shipment.job_id,
          customer_name: shipment.customer_name.company.name,
          contact_person: shipment.customer_name.primary_contact_person.name,
          shipment_name: shipment.shipment_name,
          status: shipment.shipment_status,
          origin: shipment.origin,
          destination: shipment.destination,
          shipment_type: 'air',
        }
      })
    }

    // Return all shipments if no specific job_id requested
    return NextResponse.json({
      success: true,
      data: {
        items: data.data.items.map(item => ({
          job_id: item.job_id,
          customer_name: item.customer_name.company.name,
          contact_person: item.customer_name.primary_contact_person.name,
          shipment_name: item.shipment_name,
          status: item.shipment_status,
          origin: item.origin,
          destination: item.destination,
          shipment_type: 'air',
        })),
        pagination: data.data.pagination,
      }
    })

  } catch (error) {
    console.error('ShipThis Air API integration error:', error)
    return NextResponse.json(
      { 
        error: "Failed to fetch air shipment data",
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
