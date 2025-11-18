import { User, Package, Heart, Settings, LogOut, ChevronRight } from 'lucide-react';

interface AccountPageProps {
  userName: string;
  userEmail: string;
  onLogout: () => void;
}

export function AccountPage({ userName, userEmail, onLogout }: AccountPageProps) {
  const mockOrders = [
    {
      id: 'CJ7X9K2M4',
      date: 'November 15, 2025',
      total: 245.00,
      status: 'Delivered',
      items: 2,
    },
    {
      id: 'CJ3P8N1Q5',
      date: 'October 28, 2025',
      total: 130.00,
      status: 'In Transit',
      items: 1,
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h1 className="mb-8">My Account</h1>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="bg-card border border-border p-6 space-y-6">
                <div className="text-center pb-6 border-b border-border">
                  <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="w-10 h-10 text-background" />
                  </div>
                  <h3>{userName}</h3>
                  <p className="text-sm text-muted-foreground">{userEmail}</p>
                </div>

                <nav className="space-y-2">
                  <button className="w-full flex items-center justify-between p-3 bg-primary text-background">
                    <div className="flex items-center gap-3">
                      <Package className="w-5 h-5" />
                      <span className="uppercase tracking-wider text-sm">Orders</span>
                    </div>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <button className="w-full flex items-center justify-between p-3 hover:bg-muted transition-colors">
                    <div className="flex items-center gap-3">
                      <Heart className="w-5 h-5" />
                      <span className="uppercase tracking-wider text-sm">Wishlist</span>
                    </div>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <button className="w-full flex items-center justify-between p-3 hover:bg-muted transition-colors">
                    <div className="flex items-center gap-3">
                      <Settings className="w-5 h-5" />
                      <span className="uppercase tracking-wider text-sm">Settings</span>
                    </div>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </nav>

                <button
                  onClick={onLogout}
                  className="w-full flex items-center justify-center gap-3 p-3 border border-destructive text-destructive hover:bg-destructive hover:text-background transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="uppercase tracking-wider text-sm">Logout</span>
                </button>
              </div>
            </aside>

            {/* Main Content */}
            <div className="lg:col-span-3 space-y-8">
              {/* Order History */}
              <div>
                <h2 className="mb-6">Order History</h2>
                <div className="space-y-4">
                  {mockOrders.map((order, index) => (
                    <div
                      key={order.id}
                      style={{ animationDelay: `${index * 100}ms` }}
                      className="bg-card border border-border p-6 animate-in fade-in slide-in-from-bottom-4 duration-500"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                        <div>
                          <h4 className="mb-1">Order #{order.id}</h4>
                          <p className="text-sm text-muted-foreground">{order.date}</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className={`px-4 py-2 text-sm uppercase tracking-wider ${
                            order.status === 'Delivered' 
                              ? 'bg-primary/20 text-primary' 
                              : 'bg-muted text-foreground'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <div className="text-sm text-muted-foreground">
                          {order.items} {order.items === 1 ? 'item' : 'items'} • ${order.total.toFixed(2)}
                        </div>
                        <button className="text-primary hover:underline uppercase tracking-wider text-sm">
                          View Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Wishlist Preview */}
              <div>
                <h2 className="mb-6">Wishlist</h2>
                <div className="bg-card border border-border p-12 text-center">
                  <Heart className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <p className="text-muted-foreground mb-4">Your wishlist is empty</p>
                  <button className="text-primary hover:underline uppercase tracking-wider text-sm">
                    Browse Products
                  </button>
                </div>
              </div>

              {/* Account Settings */}
              <div>
                <h2 className="mb-6">Account Settings</h2>
                <div className="bg-card border border-border p-6 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm mb-2 uppercase tracking-wider text-muted-foreground">
                        First Name
                      </label>
                      <input
                        type="text"
                        value={userName.split(' ')[0]}
                        className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:border-primary"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2 uppercase tracking-wider text-muted-foreground">
                        Last Name
                      </label>
                      <input
                        type="text"
                        value={userName.split(' ')[1] || ''}
                        className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:border-primary"
                        readOnly
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm mb-2 uppercase tracking-wider text-muted-foreground">
                      Email
                    </label>
                    <input
                      type="email"
                      value={userEmail}
                      className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:border-primary"
                      readOnly
                    />
                  </div>

                  <button className="border border-primary text-primary px-8 py-3 uppercase tracking-wider hover:bg-primary hover:text-background transition-colors">
                    Edit Profile
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
