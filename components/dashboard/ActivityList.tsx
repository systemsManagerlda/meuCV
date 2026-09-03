import { ListBox, ListBoxItem } from '@heroui/react'

interface Activity {
  id: string
  tipo: string
  descricao: string
  data: string | Date
}

interface ActivityListProps {
  activities: Activity[]
  limit?: number
}

export default function ActivityList({
  activities,
  limit = 10,
}: ActivityListProps) {
  const displayActivities = activities.slice(0, limit)

  return (
    <ListBox aria-label="Atividades">
      {displayActivities.map((activity) => (
        <ListBoxItem
          key={activity.id}
          className="flex items-center gap-3 py-3"
        >
          <div className="flex-1">
            <p className="text-sm">{activity.descricao}</p>

            <p className="text-xs text-gray-500">
              {new Date(activity.data).toLocaleDateString('pt-MZ', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </div>
        </ListBoxItem>
      ))}
    </ListBox>
  )
}