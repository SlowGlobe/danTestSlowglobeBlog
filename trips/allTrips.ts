import type { Trip } from '@/functions/trips'
import { demoTrip } from './demoTrip/demoTrip'
import { firstPost } from './firstPost/firstPost'

export const allTrips: Trip[] = [demoTrip, firstPost]
