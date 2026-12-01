import { AtlasView } from '@/components/atlas/atlas-view'
import { getAllCityAir } from '@/lib/air-quality'

export default async function Page() {
  const data = await getAllCityAir()
  return <AtlasView data={data} />
}
