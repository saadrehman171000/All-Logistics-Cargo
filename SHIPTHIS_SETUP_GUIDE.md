# ShipThis API Integration Setup Guide

This guide explains how to set up the ShipThis API integration for land shipment tracking.

## Environment Variables

Add the following environment variables to your `.env` file:

```env
# ShipThis API Configuration
SHIPTHIS_X_API_KEY=your_shipthis_api_key_here
SHIPTHIS_LOCATION=your_location
SHIPTHIS_ORGANISATION=your_organisation
SHIPTHIS_REGION=your_region
SHIPTHIS_USER_TYPE=your_usertype
```

### Required Variables

- `SHIPTHIS_X_API_KEY`: Your ShipThis API key (required)

### Optional Variables

- `SHIPTHIS_LOCATION`: Location header value
- `SHIPTHIS_ORGANISATION`: Organisation header value
- `SHIPTHIS_REGION`: Region header value
- `SHIPTHIS_USER_TYPE`: User type header value

## API Endpoints

### Land Shipments

- **Endpoint**: `/api/shipthis/land-shipments`
- **Method**: GET
- **Query Parameters**:
  - `job_id` (optional): Specific job ID to fetch

### Air Shipments

- **Endpoint**: `/api/shipthis/air-shipments`
- **Method**: GET
- **Query Parameters**:
  - `job_id` (optional): Specific job ID to fetch

### Sea Shipments

- **Endpoint**: `/api/shipthis/sea-shipments`
- **Method**: GET
- **Query Parameters**:
  - `job_id` (optional): Specific job ID to fetch

### Example Usage

```javascript
// Fetch all land shipments
const response = await fetch('/api/shipthis/land-shipments')
const data = await response.json()

// Fetch specific land shipment
const response = await fetch('/api/shipthis/land-shipments?job_id=LTT000001')
const data = await response.json()

// Fetch specific air shipment
const response = await fetch('/api/shipthis/air-shipments?job_id=AIR000001')
const data = await response.json()

// Fetch specific sea shipment
const response = await fetch('/api/shipthis/sea-shipments?job_id=SEA000001')
const data = await response.json()
```

## Integration Features

### Real-time Shipment Tracking

- The tracking form now integrates with the ShipThis API for all shipment types
- When users select any shipment type and enter a job ID, the system fetches real data
- All shipment types (Land, Air, Sea) now use live API data

### Shipment Status Mapping

The system maps ShipThis statuses to tracking stages:

- `opened` → Order received and opened
- `confirmed` → Shipment confirmed
- `in_transit` → In transit
- `delivered` → Delivered successfully
- `cancelled` → Shipment cancelled

### Error Handling

- API connection errors are handled gracefully
- Invalid job IDs show appropriate error messages
- Network issues display user-friendly error messages

## Testing

Use the sample tracking numbers provided in the form:

- **Land Transport**: `LTT000001` (or any valid land job_id from your ShipThis account)
- **Air Freight**: `AIR000001` (or any valid air job_id from your ShipThis account)
- **Ocean Freight**: `SEA000001` (or any valid sea job_id from your ShipThis account)

## Troubleshooting

### Common Issues

1. **API Key Not Working**
   - Verify the `SHIPTHIS_X_API_KEY` is correct
   - Check if the API key has proper permissions

2. **Shipment Not Found**
   - Ensure the job_id exists in your ShipThis account
   - Check if the shipment type matches the selected option (land/air/sea)

3. **Network Errors**
   - Verify internet connection
   - Check if ShipThis API is accessible from your server

### Debug Mode

Check the browser console and server logs for detailed error messages when tracking fails.

## Future Enhancements

- Real-time status updates via webhooks
- Email/SMS notifications for status changes
- Advanced filtering and search capabilities
- Bulk shipment tracking
- Integration with additional carriers

