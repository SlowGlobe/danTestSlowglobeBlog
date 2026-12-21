import type { Trip } from '@/functions/trips'
import imgUrl from '@/assets/images/other/20240922_172726-2.jpg?w=600&gallery'

export const firstPost: Trip = {
  id: 'firstPost',
  name: 'First Post',
  headerImage: imgUrl,
  date: '2026-12-21',
  locationText: 'A first post',
  geography: {
    overview: {
      center: [141.36102, 43.06341],
      zoom: 12
    }
  }
}
