import './WeatherForecast.css'
import WeatherIcon from '../WeatherIcon/WeatherIcon'
import WeatherData from '../WeatherData/WeatherData'

const WeatherForecast = (props) => {

    return (
        <>
            <div className="weather">
                <h2>{props.forecast.day}</h2>
                <WeatherIcon img={props.forecast.img} imgAlt={props.forecast.imgAlt}/>
                <WeatherData conditions={props.forecast.conditions} time={props.forecast.time}/>
            </div>
        </>
    )
}

export default WeatherForecast