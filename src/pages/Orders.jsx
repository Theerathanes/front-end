import React, { useState, useEffect } from 'react'
import { useState, useEffect } from 'react'
import api from '../services/api'

const Orders = () => {
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const [formData, setFormData] = useState({
        orderid: '',
        ordername: '',
    })

    const fetchOrders = async () => {
        setLoading(true)
        setError(null)

        try {
            const response = await api.get('/orders')
            setOrders(response.data.data || [])
        } catch (err) {
            console.error(err)
            setError("ไม่สามารถดึงข้อมูลคำสั่งซื้อได้")
        } finally {
            setLoading(false)
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            await api.post('/orders', formData)
            setFormData({
                orderid: '', 
                ordername:'',
            })

            fetchOrders()
        } catch (err) {
            console.error(err)
        }
    }

    useEffect(() => {
        fetchOrders()
    }, [])

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
                <h1 className="text-3xl font-bold mb-6">
                    จัดการคำสั่งซื้อ
                </h1>

                <form onSubmit={handleSubmit} className="mb-4">
                    <input type="text" name="orderid"value={formData.orderid}onChange={handleChange}placeholder="Orders id Kong Mueng"required/>
                    <input type="text" name="ordername"value={formData.ordername}onChange={handleChange}placeholder="Orders name Kong Mueng"required/>
                    <button type="submit" className="under-line">
                        ส่งข้อมูล
                    </button>
                </form>

                {loading && <p>Loading...</p>}
                {error && <p className="text-red-500">{error}</p>}

                {!loading && !error && (
                    <table className="min-w-full border">
                        <thead>
                            <tr>
                                <th className="border px-4 py-2">ID</th>
                                <th className="border px-4 py-2">Order</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.length > 0 ? (
                                orders.map(order => (
                                    <tr key={order.id}>
                                        <td className="border px-4 py-2">{order.id}</td>
                                        <td className="border px-4 py-2">{order.name}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="2" className="text-center py-4">
                                        ไม่พบข้อมูลคำสั่งซื้อ
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    )
}

export default Orders