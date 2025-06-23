import MealPlanTemplate from '@/components/meals/components/MealPlanTemplate'
import { useLocation, useNavigate } from 'react-router-dom'
import GlobalErrorPage from '../global-error'
import type { DietPlan } from '@/types'

const RenderMealTemplate = () => {
    const { template } = useLocation().state
    if (!template) return <GlobalErrorPage />

    const meals: DietPlan = JSON.parse(template);
    console.log(meals, template)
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
