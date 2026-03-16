import React, { useEffect, useState, useCallback } from 'react';
import { Search, Trash2, ChevronDown, ChevronUp, RefreshCw } from 'lucide-react';
import { orderAPI } from '../services/api';
import toast from 'react-hot-toast';

const STATUS_OPTIONS = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'];

const statusBadgeClass = (s) => {
  const map = { PENDING: 'pending', CONFIRMED: 'confirmed', SHIPPED: 'shipped', DELIVERED: 'delivered', CANCELLED: 'cancelled' };
  return `badge badge-${map[s] || 'pending'}`;
};

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [expanded, setExpanded] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      const res = await orderAPI.getAll();
      setOrders(res.data);
    } catch {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  const handleStatusUpdate = async (id, status) => {
    setUpdatingId(id);
    try {
      const res = await orderAPI.updateStatus(id, status);
      setOrders(prev => prev.map(o => o.id === id ? res.data : o));
      toast.success(`Order status updated to ${status}`);
    } catch {
      toast.error('Failed to update status');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this order?')) return;
    try {
      await orderAPI.delete(id);
      setOrders(prev => prev.filter(o => o.id !== id));
      toast.success('Order deleted');
    } catch {
      toast.error('Failed to delete order');
    }
  };

  const filtered = orders.filter(o => {
    const matchSearch = !search ||
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.customerEmail.toLowerCase().includes(search.toLowerCase()) ||
      String(o.id).includes(search);
    const matchStatus = !statusFilter || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
            <div><h1>Orders</h1><p>{filtered.length} total orders</p></div>
            <button className="btn btn-outline btn-sm" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.4)' }} onClick={fetchOrders}>
              <RefreshCw size={15} /> Refresh
            </button>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: 48 }}>
        <div className="search-filter-bar">
          <div className="search-wrapper">
            <Search size={16} className="search-icon" />
            <input className="search-input" placeholder="Search by name, email or order ID..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className="filter-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option value="">All Statuses</option>
            {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          {(search || statusFilter) && (
            <button className="btn btn-outline btn-sm" onClick={() => { setSearch(''); setStatusFilter(''); }}>Clear</button>
          )}
        </div>

        {loading ? (
          <div className="loading-container"><div className="spinner" /></div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No Orders Found</h3>
            <p>Orders will appear here once customers check out</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(order => (
                  <React.Fragment key={order.id}>
                    <tr>
                      <td><strong>#{order.id}</strong></td>
                      <td>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{order.customerName}</div>
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{order.customerEmail}</div>
                      </td>
                      <td><strong style={{ color: 'var(--accent)' }}>₹{Number(order.totalAmount).toFixed(2)}</strong></td>
                      <td>
                        <select
                          className={statusBadgeClass(order.status)}
                          style={{ border: 'none', cursor: 'pointer', appearance: 'auto', fontWeight: 600, fontSize: '0.72rem', letterSpacing: '0.04em' }}
                          value={order.status}
                          onChange={e => handleStatusUpdate(order.id, e.target.value)}
                          disabled={updatingId === order.id}
                        >
                          {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </td>
                      <td style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>
                        {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : '-'}
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <button
                            className="btn-icon"
                            title={expanded === order.id ? 'Collapse' : 'View items'}
                            onClick={() => setExpanded(e => e === order.id ? null : order.id)}
                          >
                            {expanded === order.id ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                          </button>
                          <button className="btn-icon danger" title="Delete" onClick={() => handleDelete(order.id)}>
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                    {expanded === order.id && (
                      <tr>
                        <td colSpan={6} style={{ padding: '0 16px 16px' }}>
                          <div style={{ background: 'var(--bg)', borderRadius: 8, padding: '16px' }}>
                            <p style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)', marginBottom: '12px' }}>Order Items</p>
                            {order.items?.map((item, idx) => (
                              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border)', fontSize: '0.87rem' }}>
                                <span>{item.productName} × {item.quantity}</span>
                                <span style={{ fontWeight: 600 }}>₹{(item.unitPrice * item.quantity).toFixed(2)}</span>
                              </div>
                            ))}
                            <div style={{ marginTop: '12px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                              <strong>Ship to:</strong> {order.shippingAddress}
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
