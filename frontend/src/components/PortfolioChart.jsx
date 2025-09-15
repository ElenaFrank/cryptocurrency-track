
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import { useCrypto } from "../conext/crypto-context"

ChartJS.register(ArcElement, Tooltip, Legend);

// формирует массив из трех рандомных целых чисел от 0 до 255 (для цветовой диаграммы)
const getRandomRGB = () => Array.from({ length: 3 }, () => Math.floor(Math.random() * 256));

export default function PortfolioChart() {
    const { assets } = useCrypto()

    const data = {
        labels: assets.map(c => c.name),
        datasets: [
            {
            label: '$',
            data: assets.map(c => c.totalAmount),

            //будет сформирован массив из rgba цветов (пример rgba(255, 159, 64, 1)) в количестве asset.lengh()
            backgroundColor: assets.map(ass => `rgba(${getRandomRGB().join(', ')}, 1)`)

            },
        ],
    }

    return (
        <div style={{
                display: 'flex',
                marginBottom: '1rem',
                justifyContent: 'center',
                height: 400
            }}>
            <Pie data = {data}/>           
        </div>
    )
}