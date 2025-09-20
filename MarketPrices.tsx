import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RefreshCw, MapPin, Package, DollarSign, Wheat, Carrot } from "lucide-react";
import { marketPrices, getMarketStats, type MarketItem } from "@/data/marketPrices";
import { useMemo, useState } from "react";

const MarketPrices = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'pulses' | 'vegetables'>('all');
  const [sortBy, setSortBy] = useState<'name' | 'price'>('name');

  // Process the market data
  const processedData = useMemo(() => {
    let filtered = marketPrices;
    
    if (selectedCategory !== 'all') {
      filtered = marketPrices.filter(item => item.category === selectedCategory);
    }
    
    return filtered.sort((a, b) => {
      if (sortBy === 'price') {
        return a.price - b.price;
      }
      return a.name.localeCompare(b.name);
    });
  }, [selectedCategory, sortBy]);

  const stats = getMarketStats();

  const getCategoryIcon = (category: string) => {
    return category === 'pulses' ? <Wheat className="h-4 w-4" /> : <Carrot className="h-4 w-4" />;
  };

  const getCategoryBadge = (category: string) => {
    return category === 'pulses' 
      ? <Badge variant="outline" className="text-orange-600 border-orange-200">Pulses</Badge>
      : <Badge variant="outline" className="text-green-600 border-green-200">Vegetables</Badge>;
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Market Prices
            </h1>
            <p className="text-muted-foreground">
              Fresh pulses and vegetables at competitive prices
            </p>
          </div>
          <div className="flex gap-2">
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value as 'all' | 'pulses' | 'vegetables')}
              className="px-3 py-2 border rounded-md bg-background"
            >
              <option value="all">All Items</option>
              <option value="pulses">Pulses</option>
              <option value="vegetables">Vegetables</option>
            </select>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value as 'name' | 'price')}
              className="px-3 py-2 border rounded-md bg-background"
            >
              <option value="name">Sort by Name</option>
              <option value="price">Sort by Price</option>
            </select>
          </div>
        </div>

        {/* Market Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-700 mb-1">Total Items</p>
                  <p className="text-2xl font-bold text-green-800">{stats.totalItems}</p>
                </div>
                <Package className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-orange-700 mb-1">Pulses</p>
                  <p className="text-2xl font-bold text-orange-800">{stats.pulsesCount}</p>
                </div>
                <Wheat className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-700 mb-1">Vegetables</p>
                  <p className="text-2xl font-bold text-blue-800">{stats.vegetablesCount}</p>
                </div>
                <Carrot className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-primary/10 to-primary/20 border-primary/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-primary mb-1">Avg Price</p>
                  <p className="text-2xl font-bold text-primary">Rs. {stats.averagePrice.toFixed(0)}</p>
                </div>
                <DollarSign className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Market Items List */}
        <Card>
          <CardHeader>
            <CardTitle>Market Items ({processedData.length} items)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <div className="grid gap-4">
                {processedData.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center">
                        {getCategoryIcon(item.category)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-semibold text-lg">{item.name}</h3>
                          {getCategoryBadge(item.category)}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>Quantity: {item.quantity}</span>
                          <span>• Unit: {item.unit}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary mb-1">
                        Rs. {item.price.toFixed(2)}
                        <span className="text-sm font-normal text-muted-foreground">
                          /{item.unit}
                        </span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {item.quantity}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Market Insights */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Market Insights</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <h4 className="font-semibold text-red-800 mb-2">Most Expensive Item</h4>
                <p className="text-sm text-red-700">
                  {stats.mostExpensive?.name} at Rs. {stats.mostExpensive?.price.toFixed(2)} per {stats.mostExpensive?.unit}
                </p>
              </div>
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">Cheapest Item</h4>
                <p className="text-sm text-green-700">
                  {stats.cheapest?.name} at Rs. {stats.cheapest?.price.toFixed(2)} per {stats.cheapest?.unit}
                </p>
              </div>
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">Price Range</h4>
                <p className="text-sm text-blue-700">
                  Prices range from Rs. {stats.minPrice.toFixed(2)} to Rs. {stats.maxPrice.toFixed(2)} 
                  with an average of Rs. {stats.averagePrice.toFixed(2)}
                </p>
              </div>
              <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <h4 className="font-semibold text-purple-800 mb-2">Category Breakdown</h4>
                <p className="text-sm text-purple-700">
                  {stats.pulsesCount} pulses and {stats.vegetablesCount} vegetables available
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MarketPrices;