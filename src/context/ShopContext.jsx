import React, { createContext, useContext, useState, useEffect } from 'react';
import { SITE_DATA } from '../data/siteData';

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  // Cart state persisted in localStorage
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('target_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Wishlist state persisted in localStorage
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('target_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // User auth state
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('target_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  // UI state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('target_cart', JSON.stringify(cart));
    } catch (e) {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('target_wishlist', JSON.stringify(wishlist));
    } catch (e) {}
  }, [wishlist]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('target_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('target_user');
      }
    } catch (e) {}
  }, [user]);

  const showToast = (message, type = 'success') => {
    setToastMessage({ message, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const addToCart = (product, selectedVariant = null, quantity = 1) => {
    const variant = selectedVariant || (product.variants && product.variants[0]) || {
      id: 'default',
      name: 'Standard',
      price: product.price,
      image: product.featuredImage
    };

    const cartItemId = `${product.id}-${variant.name}`;

    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(item => item.cartItemId === cartItemId);
      if (existingIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingIndex].quantity += quantity;
        return newCart;
      } else {
        return [
          ...prevCart,
          {
            cartItemId,
            productId: product.id,
            handle: product.handle,
            title: product.title,
            variantName: variant.name,
            price: variant.price || product.price,
            comparePrice: variant.comparePrice || product.comparePrice,
            image: variant.image || product.featuredImage,
            quantity
          }
        ];
      }
    });

    showToast(`Added "${product.title}" to your cart!`);
    setIsCartOpen(true);
  };

  const updateQuantity = (cartItemId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart(prev => prev.map(item => item.cartItemId === cartItemId ? { ...item, quantity: newQty } : item));
  };

  const removeFromCart = (cartItemId) => {
    setCart(prev => prev.filter(item => item.cartItemId !== cartItemId));
    showToast("Item removed from cart", "info");
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.some(item => item.id === product.id);
      if (exists) {
        showToast(`Removed from Wishlist`);
        return prev.filter(item => item.id !== product.id);
      } else {
        showToast(`Saved to Wishlist! ❤️`);
        return [...prev, product];
      }
    });
  };

  const isInWishlist = (productId) => {
    return wishlist.some(item => item.id === productId);
  };

  // Calculations
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartCompareTotal = cart.reduce((total, item) => total + ((item.comparePrice || item.price * 1.5) * item.quantity), 0);
  const totalSavings = Math.max(0, cartCompareTotal - cartSubtotal);

  let couponDiscount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.type === 'percent') {
      couponDiscount = Math.round((cartSubtotal * appliedCoupon.discount) / 100);
    } else if (appliedCoupon.type === 'flat') {
      couponDiscount = appliedCoupon.discount;
    }
  }

  const shippingCost = cartSubtotal >= 499 || (appliedCoupon && appliedCoupon.type === 'shipping') ? 0 : 70;
  const grandTotal = Math.max(0, cartSubtotal - couponDiscount + shippingCost);

  const applyCouponCode = (code) => {
    const formatted = code.trim().toUpperCase();
    const found = SITE_DATA.coupons.find(c => c.code === formatted);
    if (!found) {
      return { success: false, message: "Invalid coupon code" };
    }
    if (cartSubtotal < found.minOrder) {
      return { success: false, message: `Minimum order amount for ${found.code} is ₹${found.minOrder}` };
    }
    setAppliedCoupon(found);
    showToast(`Coupon ${found.code} applied! Saved ₹${found.type === 'percent' ? Math.round((cartSubtotal * found.discount) / 100) : found.discount}`);
    return { success: true, message: `Coupon applied: ${found.desc}` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast("Coupon removed", "info");
  };

  const loginUser = (phoneOrEmail, name = "Target Member") => {
    const newUser = {
      name,
      contact: phoneOrEmail,
      isLoggedIn: true,
      joinedAt: new Date().toLocaleDateString('en-IN')
    };
    setUser(newUser);
    setIsAuthModalOpen(false);
    showToast(`Welcome back, ${name}!`);
  };

  const logoutUser = () => {
    setUser(null);
    showToast("Logged out successfully");
  };

  return (
    <ShopContext.Provider
      value={{
        cart,
        cartItemCount,
        cartSubtotal,
        cartCompareTotal,
        totalSavings,
        couponDiscount,
        shippingCost,
        grandTotal,
        appliedCoupon,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        applyCouponCode,
        removeCoupon,
        isCartOpen,
        setIsCartOpen,
        wishlist,
        toggleWishlist,
        isInWishlist,
        isSearchOpen,
        setIsSearchOpen,
        isAuthModalOpen,
        setIsAuthModalOpen,
        user,
        loginUser,
        logoutUser,
        toastMessage,
        showToast
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
