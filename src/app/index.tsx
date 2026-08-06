import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Dimensions,
  SafeAreaView,
  StatusBar,
  Modal,
  FlatList,
  Alert,
} from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { authHelper } from '@/lib/auth';
import { router } from 'expo-router';

// Get screen width for responsive sizing
const { width } = Dimensions.get('window');

// Data Types
interface Dish {
  id: string;
  name: string;
  category: 'Pizza' | 'Burger' | 'Boritto' | 'Hot Dog' | 'Veg' | 'Others';
  price: number;
  rating: number;
  time: string;
  image: string;
}

interface Restaurant {
  id: string;
  name: string;
  location: 'Ontario, Canada' | 'New York, USA' | 'London, UK';
  logo: string;
  dishes: Dish[];
}

// 10 Mock Restaurants across 3 Locations
const RESTAURANTS_DATA: Restaurant[] = [
  // --- Ontario, Canada ---
  {
    id: 'ontario-1',
    name: 'Gusto Pizza & Pasta',
    location: 'Ontario, Canada',
    logo: 'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?q=80&w=100',
    dishes: [
      {
        id: 'dish-1',
        name: 'Mexican Pizza',
        category: 'Pizza',
        price: 9.50,
        rating: 5.0,
        time: '28 min',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=300'
      },
      {
        id: 'dish-2',
        name: 'Chicken karahi',
        category: 'Veg', // Categorized as curry/other in app, but mapped under Veg/Others
        price: 19.23,
        rating: 4.5,
        time: '20 min',
        image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=300'
      }
    ]
  },
  {
    id: 'ontario-2',
    name: 'Burger Haven & Fries',
    location: 'Ontario, Canada',
    logo: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=100',
    dishes: [
      {
        id: 'dish-3',
        name: 'Classic Beef Burger',
        category: 'Burger',
        price: 12.50,
        rating: 4.5,
        time: '15 min',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=300'
      }
    ]
  },
  {
    id: 'ontario-3',
    name: 'El Tapatio Burritos',
    location: 'Ontario, Canada',
    logo: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=100',
    dishes: [
      {
        id: 'dish-4',
        name: 'Cheesy Boritto',
        category: 'Boritto',
        price: 10.99,
        rating: 4.4,
        time: '18 min',
        image: 'https://images.unsplash.com/photo-1626379616459-b2ce1d9decbb?q=80&w=300'
      }
    ]
  },
  {
    id: 'ontario-4',
    name: 'Ontario Street Grill',
    location: 'Ontario, Canada',
    logo: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=100',
    dishes: [
      {
        id: 'dish-5',
        name: 'Meggie Hot Dog',
        category: 'Hot Dog',
        price: 3.00,
        rating: 4.0,
        time: '10 min',
        image: 'https://images.unsplash.com/photo-1619740455993-9e612b1af08a?q=80&w=300'
      }
    ]
  },
  
  // --- New York, USA ---
  {
    id: 'ny-1',
    name: 'Empire Slice Pizza',
    location: 'New York, USA',
    logo: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=100',
    dishes: [
      {
        id: 'dish-6',
        name: 'NY Classic Pizza',
        category: 'Pizza',
        price: 14.99,
        rating: 4.9,
        time: '12 min',
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=300'
      }
    ]
  },
  {
    id: 'ny-2',
    name: 'Broadway Burgers',
    location: 'New York, USA',
    logo: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=100',
    dishes: [
      {
        id: 'dish-7',
        name: 'Smoky BBQ Burger',
        category: 'Burger',
        price: 13.50,
        rating: 4.7,
        time: '20 min',
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=300'
      }
    ]
  },
  {
    id: 'ny-3',
    name: 'NYC Hot Dogs',
    location: 'New York, USA',
    logo: 'https://images.unsplash.com/photo-1619740455993-9e612b1af08a?q=80&w=100',
    dishes: [
      {
        id: 'dish-8',
        name: 'Coney Island Hot Dog',
        category: 'Hot Dog',
        price: 5.99,
        rating: 4.3,
        time: '8 min',
        image: 'https://images.unsplash.com/photo-1619740455993-9e612b1af08a?q=80&w=300'
      }
    ]
  },

  // --- London, UK ---
  {
    id: 'london-1',
    name: 'Stonebaked London',
    location: 'London, UK',
    logo: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=100',
    dishes: [
      {
        id: 'dish-9',
        name: 'Margherita Pizza',
        category: 'Pizza',
        price: 11.50,
        rating: 4.7,
        time: '18 min',
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=300'
      }
    ]
  },
  {
    id: 'london-2',
    name: 'The Royal Burrito',
    location: 'London, UK',
    logo: 'https://images.unsplash.com/photo-1626379616459-b2ce1d9decbb?q=80&w=100',
    dishes: [
      {
        id: 'dish-10',
        name: 'Spicy Chicken Boritto',
        category: 'Boritto',
        price: 12.00,
        rating: 4.5,
        time: '15 min',
        image: 'https://images.unsplash.com/photo-1626379616459-b2ce1d9decbb?q=80&w=300'
      }
    ]
  },
  {
    id: 'london-3',
    name: 'London Veg Grill',
    location: 'London, UK',
    logo: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=100',
    dishes: [
      {
        id: 'dish-11',
        name: 'Vegan Quinoa Bowl',
        category: 'Veg',
        price: 10.50,
        rating: 4.6,
        time: '12 min',
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=300'
      }
    ]
  }
];

// Top Brands
const TOP_BRANDS = [
  { id: '1', name: "McDonald's", logo: 'https://images.unsplash.com/photo-1626379616459-b2ce1d9decbb?q=80&w=100' },
  { id: '2', name: 'KFC', logo: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=100' },
  { id: '3', name: 'Starbucks', logo: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=100' },
  { id: '4', name: 'Subway', logo: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=100' },
];

export default function AppContainer() {
  // Navigation / Tabs State
  const [activeTab, setActiveTab] = useState<'home' | 'offer' | 'cart' | 'profile'>('home');

  // Shared Global States
  const [selectedLocation, setSelectedLocation] = useState<'Ontario, Canada' | 'New York, USA' | 'London, UK'>('Ontario, Canada');
  const [cartItems, setCartItems] = useState<{ dish: Dish; quantity: number }[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  const [locationModalVisible, setLocationModalVisible] = useState(false);
  const [userEmail, setUserEmail] = useState<string>('');

  useEffect(() => {
    authHelper.getSession().then((user) => {
      if (user?.email) {
        setUserEmail(user.email);
      }
    });
  }, []);

  // Add Item to Cart
  const handleAddToCart = (dish: Dish) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.dish.id === dish.id);
      if (existing) {
        return prevItems.map((item) =>
          item.dish.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { dish, quantity: 1 }];
    });
    Alert.alert('Success', `${dish.name} added to cart!`);
  };

  // Adjust item quantity in Cart
  const updateCartQuantity = (dishId: string, delta: number) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) => {
          if (item.dish.id === dishId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is { dish: Dish; quantity: number } => item !== null)
    );
  };

  // Render active screen
  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return renderHomeScreen();
      case 'offer':
        return renderOfferScreen();
      case 'cart':
        return renderCartScreen();
      case 'profile':
        return renderProfileScreen();
    }
  };

  // --- HOME SCREEN VIEW ---
  const renderHomeScreen = () => {
    // 1. Filter restaurants by location
    const restaurantsInLoc = RESTAURANTS_DATA.filter(
      (r) => r.location === selectedLocation
    );

    // 2. Gather all dishes in this location
    let allDishes: (Dish & { restaurantName: string })[] = [];
    restaurantsInLoc.forEach((res) => {
      res.dishes.forEach((d) => {
        allDishes.push({ ...d, restaurantName: res.name });
      });
    });

    // 3. Filter dishes by Search Query
    if (searchQuery) {
      allDishes = allDishes.filter(
        (dish) =>
          dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          dish.restaurantName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // 4. Filter dishes by Food Category
    if (selectedCategory !== 'All') {
      allDishes = allDishes.filter((dish) => dish.category === selectedCategory);
    }

    const categories = [
      { id: 'All', label: 'All', icon: 'list' },
      { id: 'Pizza', label: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=100' },
      { id: 'Burger', label: 'Burger', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=100' },
      { id: 'Boritto', label: 'Boritto', image: 'https://images.unsplash.com/photo-1626379616459-b2ce1d9decbb?q=80&w=100' },
      { id: 'Hot Dog', label: 'Hot Dog', image: 'https://images.unsplash.com/photo-1619740455993-9e612b1af08a?q=80&w=100' },
      { id: 'Veg', label: 'Veg', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=100' },
    ];

    return (
      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.locationSelector}
            onPress={() => setLocationModalVisible(true)}
          >
            <Ionicons name="location" size={24} color="#FF8A00" />
            <Text style={styles.locationText}>{selectedLocation}</Text>
            <Ionicons name="chevron-down" size={18} color="#666" />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications" size={20} color="#FF8A00" />
          </TouchableOpacity>
        </View>

        {/* Search Bar Section */}
        <View style={styles.searchRow}>
          <View style={styles.searchBarContainer}>
            <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Restaurant, item & more"
              placeholderTextColor="#999"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <TouchableOpacity style={styles.filterButton}>
            <Ionicons name="options-outline" size={22} color="#666" />
          </TouchableOpacity>
        </View>

        {/* Promo Slider Banner */}
        <View style={styles.promoBannerContainer}>
          <Image
            source={require('@/assets/images/delivery_banner.png')}
            style={styles.promoImage}
          />
          {/* Overlay text matching the exact styling */}
          <View style={styles.promoOverlay}>
            <Text style={styles.promoDiscount}>50% OFF</Text>
            <Text style={styles.promoSub}>Grab this offer</Text>
            <Text style={styles.promoTitle}>ON YOUR FIRST ORDER</Text>
            <TouchableOpacity style={styles.promoButton}>
              <Text style={styles.promoButtonText}>Order Now</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Dot slider indicator */}
        <View style={styles.dotsRow}>
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>

        {/* Food Categories */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Food Categories</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesScroll}
        >
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryCard,
                  isSelected && styles.categoryCardSelected,
                ]}
                onPress={() => setSelectedCategory(cat.id)}
              >
                <View style={styles.categoryImageWrapper}>
                  {cat.image ? (
                    <Image source={{ uri: cat.image }} style={styles.categoryImage} />
                  ) : (
                    <Ionicons name="list" size={24} color={isSelected ? '#ffffff' : '#FF8A00'} />
                  )}
                </View>
                <Text style={[styles.categoryLabel, isSelected && styles.categoryLabelSelected]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Recommended Section */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Recommended For You</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>

        {allDishes.length === 0 ? (
          <View style={styles.noDataContainer}>
            <Ionicons name="fast-food-outline" size={48} color="#ccc" />
            <Text style={styles.noDataText}>No food items found matching your filters</Text>
          </View>
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.recommendedScroll}
          >
            {allDishes.map((dish) => (
              <View key={dish.id} style={styles.foodCard}>
                <Image source={{ uri: dish.image }} style={styles.foodCardImage} />
                <View style={styles.foodCardContent}>
                  <Text style={styles.foodCardTitle} numberOfLines={1}>
                    {dish.name}
                  </Text>
                  
                  {/* Rating / Time */}
                  <View style={styles.ratingRow}>
                    <Ionicons name="star" size={14} color="#FF8A00" />
                    <Text style={styles.ratingText}> {dish.rating.toFixed(1)}</Text>
                    <Text style={styles.ratingDivider}> | </Text>
                    <Text style={styles.timeText}>{dish.time}</Text>
                  </View>

                  {/* Price & Buy Button */}
                  <View style={styles.priceRow}>
                    <Text style={styles.priceText}>${dish.price.toFixed(2)}</Text>
                    <TouchableOpacity
                      style={styles.addCartButton}
                      onPress={() => handleAddToCart(dish)}
                    >
                      <Ionicons name="cart" size={16} color="#ffffff" />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>
        )}

        {/* Top Brands */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Top Brands</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.brandsScroll}
        >
          {TOP_BRANDS.map((brand) => (
            <View key={brand.id} style={styles.brandCard}>
              <View style={styles.brandLogoWrapper}>
                <Image source={{ uri: brand.logo }} style={styles.brandLogo} />
              </View>
              <Text style={styles.brandLabel}>{brand.name}</Text>
            </View>
          ))}
        </ScrollView>
        
        {/* Extra spacing at the bottom so it isn't covered by bottom tabs */}
        <View style={{ height: 100 }} />
      </ScrollView>
    );
  };

  // --- OFFER SCREEN VIEW ---
  const renderOfferScreen = () => {
    return (
      <ScrollView contentContainerStyle={styles.simpleTabContainer}>
        <Text style={styles.tabTitle}>Special Offers</Text>
        
        <View style={styles.offerPromoCard}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600' }}
            style={styles.offerPromoImage}
          />
          <View style={styles.offerPromoBody}>
            <Text style={styles.offerPromoPercent}>50% OFF</Text>
            <Text style={styles.offerPromoTitle}>Voucher: BITE50</Text>
            <Text style={styles.offerPromoDesc}>Save 50% on your next order from verified top brands.</Text>
          </View>
        </View>

        <View style={styles.offerPromoCard}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600' }}
            style={styles.offerPromoImage}
          />
          <View style={styles.offerPromoBody}>
            <Text style={styles.offerPromoPercent}>FREE DELIVERY</Text>
            <Text style={styles.offerPromoTitle}>Weekend Treat</Text>
            <Text style={styles.offerPromoDesc}>Free delivery on all local orders over $20 this Saturday & Sunday.</Text>
          </View>
        </View>
      </ScrollView>
    );
  };

  // --- CART SCREEN VIEW ---
  const renderCartScreen = () => {
    const subtotal = cartItems.reduce((acc, item) => acc + item.dish.price * item.quantity, 0);
    const deliveryFee = subtotal > 20 ? 0 : 2.99;
    const total = subtotal + deliveryFee;

    if (cartItems.length === 0) {
      return (
        <View style={styles.emptyCartContainer}>
          <Ionicons name="basket-outline" size={80} color="#ccc" />
          <Text style={styles.emptyCartTitle}>Your Cart is Empty</Text>
          <Text style={styles.emptyCartSubtitle}>Browse restaurants and add items to your cart.</Text>
          <TouchableOpacity style={styles.browseButton} onPress={() => setActiveTab('home')}>
            <Text style={styles.browseButtonText}>Browse Restaurants</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <View style={styles.cartTabContainer}>
        <Text style={styles.tabTitle}>Your Order</Text>
        <ScrollView style={styles.cartItemsScroll}>
          {cartItems.map((item) => (
            <View key={item.dish.id} style={styles.cartItemRow}>
              <Image source={{ uri: item.dish.image }} style={styles.cartItemImage} />
              <View style={styles.cartItemDetails}>
                <Text style={styles.cartItemName}>{item.dish.name}</Text>
                <Text style={styles.cartItemPrice}>${item.dish.price.toFixed(2)}</Text>
              </View>
              
              {/* Quantity Controls */}
              <View style={styles.quantityControls}>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => updateCartQuantity(item.dish.id, -1)}
                >
                  <Ionicons name="remove" size={16} color="#666" />
                </TouchableOpacity>
                <Text style={styles.qtyText}>{item.quantity}</Text>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => updateCartQuantity(item.dish.id, 1)}
                >
                  <Ionicons name="add" size={16} color="#666" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Pricing Summary */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryVal}>${subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery Fee</Text>
            <Text style={styles.summaryVal}>
              {deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`}
            </Text>
          </View>
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalVal}>${total.toFixed(2)}</Text>
          </View>

          <TouchableOpacity
            style={styles.checkoutButton}
            onPress={() => Alert.alert('Checkout', 'Order placed successfully!')}
          >
            <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
          </TouchableOpacity>
        </View>
        <View style={{ height: 100 }} />
      </View>
    );
  };

  // --- PROFILE SCREEN VIEW ---
  const renderProfileScreen = () => {
    return (
      <View style={styles.profileTabContainer}>
        <Text style={styles.tabTitle}>My Profile</Text>

        <View style={styles.profileHeaderCard}>
          <View style={styles.avatarCircle}>
            <Ionicons name="person" size={50} color="#FF8A00" />
          </View>
          <Text style={styles.profileName}>Bite Foodie</Text>
          <Text style={styles.profileEmail}>{userEmail || 'foodie@example.com'}</Text>
        </View>

        <View style={styles.profileSettingsList}>
          <View style={styles.settingsRow}>
            <Ionicons name="location-outline" size={22} color="#666" />
            <Text style={styles.settingsText}>Active Location: {selectedLocation}</Text>
          </View>
          <View style={styles.settingsRow}>
            <Ionicons name="time-outline" size={22} color="#666" />
            <Text style={styles.settingsText}>Order History</Text>
          </View>
          <View style={styles.settingsRow}>
            <Ionicons name="card-outline" size={22} color="#666" />
            <Text style={styles.settingsText}>Payments</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.profileSignOutButton}
          onPress={async () => await authHelper.setSession(null)}
        >
          <Text style={styles.signOutBtnText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* Active screen content */}
      <View style={styles.contentArea}>{renderContent()}</View>

      {/* Custom Bottom Tab Bar matching the design image */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => setActiveTab('home')}
        >
          <Ionicons
            name={activeTab === 'home' ? 'home' : 'home-outline'}
            size={22}
            color={activeTab === 'home' ? '#FF8A00' : '#8E8E93'}
          />
          <Text style={[styles.tabLabel, activeTab === 'home' && styles.tabLabelActive]}>
            Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => setActiveTab('offer')}
        >
          <Ionicons
            name={activeTab === 'offer' ? 'pricetag' : 'pricetag-outline'}
            size={22}
            color={activeTab === 'offer' ? '#FF8A00' : '#8E8E93'}
          />
          <Text style={[styles.tabLabel, activeTab === 'offer' && styles.tabLabelActive]}>
            Offer
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => setActiveTab('cart')}
        >
          <View style={styles.cartIconWrapper}>
            <Ionicons
              name={activeTab === 'cart' ? 'cart' : 'cart-outline'}
              size={22}
              color={activeTab === 'cart' ? '#FF8A00' : '#8E8E93'}
            />
            {cartItems.length > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                </Text>
              </View>
            )}
          </View>
          <Text style={[styles.tabLabel, activeTab === 'cart' && styles.tabLabelActive]}>
            Cart
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => setActiveTab('profile')}
        >
          <Ionicons
            name={activeTab === 'profile' ? 'person' : 'person-outline'}
            size={22}
            color={activeTab === 'profile' ? '#FF8A00' : '#8E8E93'}
          />
          <Text style={[styles.tabLabel, activeTab === 'profile' && styles.tabLabelActive]}>
            Profile
          </Text>
        </TouchableOpacity>
      </View>

      {/* Location Selection Overlay Modal */}
      <Modal
        visible={locationModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setLocationModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Choose Location</Text>
            
            <TouchableOpacity
              style={styles.modalItem}
              onPress={() => {
                setSelectedLocation('Ontario, Canada');
                setLocationModalVisible(false);
              }}
            >
              <Ionicons name="location" size={20} color="#FF8A00" />
              <Text style={styles.modalItemText}>Ontario, Canada</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modalItem}
              onPress={() => {
                setSelectedLocation('New York, USA');
                setLocationModalVisible(false);
              }}
            >
              <Ionicons name="location" size={20} color="#FF8A00" />
              <Text style={styles.modalItemText}>New York, USA</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modalItem}
              onPress={() => {
                setSelectedLocation('London, UK');
                setLocationModalVisible(false);
              }}
            >
              <Ionicons name="location" size={20} color="#FF8A00" />
              <Text style={styles.modalItemText}>London, UK</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modalCloseButton}
              onPress={() => setLocationModalVisible(false)}
            >
              <Text style={styles.modalCloseText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

// Styling matching UI specifications
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  contentArea: {
    flex: 1,
  },
  scrollContainer: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
  },
  locationSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  locationText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF5E6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  searchBarContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F7',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 48,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333333',
  },
  filterButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F5F5F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  promoBannerContainer: {
    marginHorizontal: 20,
    height: 150,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    marginTop: 10,
  },
  promoImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  promoOverlay: {
    position: 'absolute',
    left: 20,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    width: '60%',
  },
  promoDiscount: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '900',
  },
  promoSub: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
  },
  promoTitle: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginTop: 2,
  },
  promoButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  promoButtonText: {
    color: '#FF8A00',
    fontSize: 12,
    fontWeight: '700',
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginVertical: 12,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#E0E0E0',
  },
  dotActive: {
    width: 14,
    backgroundColor: '#FF8A00',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
  },
  seeAllText: {
    fontSize: 13,
    color: '#FF8A00',
    fontWeight: '600',
  },
  categoriesScroll: {
    paddingLeft: 20,
    gap: 16,
    paddingBottom: 4,
  },
  categoryCard: {
    alignItems: 'center',
    width: 64,
  },
  categoryCardSelected: {
    // Styling if selected
  },
  categoryImageWrapper: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F5F5F7',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  categoryImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  categoryLabel: {
    fontSize: 12,
    color: '#666666',
    fontWeight: '500',
    marginTop: 8,
  },
  categoryLabelSelected: {
    color: '#FF8A00',
    fontWeight: '700',
  },
  recommendedScroll: {
    paddingLeft: 20,
    gap: 16,
    paddingBottom: 8,
  },
  foodCard: {
    width: 160,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0F0F2',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  foodCardImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  foodCardContent: {
    padding: 12,
  },
  foodCardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666666',
  },
  ratingDivider: {
    color: '#CCCCCC',
    fontSize: 12,
  },
  timeText: {
    fontSize: 12,
    color: '#8E8E93',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#333333',
  },
  addCartButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FF8A00',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandsScroll: {
    paddingLeft: 20,
    gap: 16,
  },
  brandCard: {
    alignItems: 'center',
    width: 70,
  },
  brandLogoWrapper: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  brandLogo: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  brandLabel: {
    fontSize: 11,
    color: '#666666',
    fontWeight: '500',
    marginTop: 6,
    textAlign: 'center',
  },
  tabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    paddingBottom: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 11,
    color: '#8E8E93',
    fontWeight: '600',
    marginTop: 4,
  },
  tabLabelActive: {
    color: '#FF8A00',
  },
  cartIconWrapper: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    right: -8,
    top: -4,
    backgroundColor: '#FF8A00',
    borderRadius: 8,
    width: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 9,
    fontWeight: '800',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '80%',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 16,
    textAlign: 'center',
  },
  modalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  modalItemText: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '500',
  },
  modalCloseButton: {
    marginTop: 16,
    alignItems: 'center',
    paddingVertical: 12,
  },
  modalCloseText: {
    color: '#999999',
    fontSize: 16,
    fontWeight: '600',
  },
  noDataContainer: {
    alignItems: 'center',
    paddingVertical: 40,
    gap: 12,
  },
  noDataText: {
    color: '#999999',
    fontSize: 14,
    textAlign: 'center',
  },
  
  // --- Simple Screen layouts for other Tabs ---
  simpleTabContainer: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#ffffff',
    gap: 20,
  },
  tabTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#333333',
    marginBottom: 10,
  },
  offerPromoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  offerPromoImage: {
    width: '100%',
    height: 140,
  },
  offerPromoBody: {
    padding: 16,
  },
  offerPromoPercent: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FF8A00',
    marginBottom: 4,
  },
  offerPromoTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 6,
  },
  offerPromoDesc: {
    fontSize: 13,
    color: '#666666',
    lineHeight: 18,
  },
  emptyCartContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
    backgroundColor: '#ffffff',
  },
  emptyCartTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#333333',
    marginTop: 20,
  },
  emptyCartSubtitle: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
  browseButton: {
    backgroundColor: '#FF8A00',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
  },
  browseButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  cartTabContainer: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 20,
  },
  cartItemsScroll: {
    flex: 1,
  },
  cartItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  cartItemImage: {
    width: 60,
    height: 60,
    borderRadius: 10,
  },
  cartItemDetails: {
    flex: 1,
    marginLeft: 12,
  },
  cartItemName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333333',
  },
  cartItemPrice: {
    fontSize: 14,
    color: '#FF8A00',
    fontWeight: '600',
    marginTop: 4,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F7',
    borderRadius: 16,
    padding: 4,
    gap: 8,
  },
  qtyBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333333',
  },
  summaryContainer: {
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    paddingTop: 16,
    marginTop: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666666',
  },
  summaryVal: {
    fontSize: 14,
    color: '#333333',
    fontWeight: '600',
  },
  totalRow: {
    marginTop: 8,
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '800',
    color: '#333333',
  },
  totalVal: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FF8A00',
  },
  checkoutButton: {
    backgroundColor: '#FF8A00',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  checkoutButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  profileTabContainer: {
    flex: 1,
    padding: 20,
    backgroundColor: '#ffffff',
  },
  profileHeaderCard: {
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#FFF5E6',
    borderRadius: 16,
    marginBottom: 24,
  },
  avatarCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
  },
  profileEmail: {
    fontSize: 14,
    color: '#666666',
    marginTop: 4,
  },
  profileSettingsList: {
    gap: 12,
    marginBottom: 32,
  },
  settingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F9F9FB',
    borderRadius: 12,
    gap: 12,
  },
  settingsText: {
    fontSize: 15,
    color: '#333333',
    fontWeight: '500',
  },
  profileSignOutButton: {
    backgroundColor: '#FF8A00',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  signOutBtnText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});
