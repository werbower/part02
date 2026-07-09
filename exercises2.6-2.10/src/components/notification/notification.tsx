
import styles from './notification.module.css'

type NotificationType = 'success'|'failure'
export type NotificationBody = {type: NotificationType, message: string}

export default function Notification(props: NotificationBody) {


    return(<>
    <div className={`${props.type} ${styles.notification}` }>
        {props.message}
    </div>

    </>)

}