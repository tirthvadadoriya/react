import { useEffect, useState } from 'react'

function useCurrencyInfo(currency) {
    const [data, setData] = useState({})

    useEffect(() => {
        const currencyCode = (currency || 'usd').toUpperCase()

        fetch(`https://open.er-api.com/v6/latest/${currencyCode}`)
            .then((res) => res.json())
            .then((res) => {
                const normalizedRates = Object.fromEntries(
                    Object.entries(res.rates ?? {}).map(([code, value]) => [code.toLowerCase(), value])
                )
                setData(normalizedRates)
            })
            .catch(() => setData({}))
    }, [currency])

    return data
}

export default useCurrencyInfo