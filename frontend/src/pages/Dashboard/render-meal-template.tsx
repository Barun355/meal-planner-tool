import MealPlanTemplate from '@/components/meals/components/MealPlanTemplate'
import { useNavigate, useSearchParams } from 'react-router-dom'
import GlobalErrorPage from '../global-error'
import type { DietPlan } from '@/types'

const RenderMealTemplate = () => {
    const [searchParams] = useSearchParams()
    const template = searchParams.get("template")
    if (!template) return <GlobalErrorPage />

    const meals: DietPlan = JSON.parse(template);
    const navigate = useNavigate()

  return (
    <>
      <MealPlanTemplate 
        item={meals}
        onClose={() => navigate(-1)}
        close
      />
    </>
  )
}

export default RenderMealTemplate
