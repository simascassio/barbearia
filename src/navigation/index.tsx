// src/navigation/index.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';

import { Colors } from '../theme';
import { useAuthStore } from '../store/authStore';

// Screens — Auth
import LoginScreen       from '../screens/auth/LoginScreen';
import VerifyCodeScreen  from '../screens/auth/VerifyCodeScreen';

// Screens — App
import HomeScreen        from '../screens/app/HomeScreen';
import ServicosScreen    from '../screens/app/ServicosScreen';
import AgendamentoScreen from '../screens/app/AgendamentoScreen';
import PerfilScreen      from '../screens/app/PerfilScreen';
import QuemSomosScreen   from '../screens/app/QuemSomosScreen';
import ValoresScreen     from '../screens/app/ValoresScreen';
import AvaliacoesScreen  from '../screens/app/AvaliacoesScreen';

// Drawers personalizado
import CustomDrawer from '../components/common/CustomDrawer';

export type RootStackParamList = {
  Auth:     undefined;
  Main:     undefined;
};

export type AuthStackParamList = {
  Login:      undefined;
  VerifyCode: { phone: string };
};

export type TabParamList = {
  HomeTab:      undefined;
  AgendaTab:    undefined;
  ServicosTab:  undefined;
  PerfilTab:    undefined;
};

export type DrawerParamList = {
  Tabs:        undefined;
  QuemSomos:   undefined;
  Valores:     undefined;
  Avaliações:  undefined;
};

const RootStack  = createNativeStackNavigator<RootStackParamList>();
const AuthStack  = createNativeStackNavigator<AuthStackParamList>();
const Tab        = createBottomTabNavigator<TabParamList>();
const Drawer     = createDrawerNavigator<DrawerParamList>();

// ─── Auth Stack ───────────────────────────────────────────────
function AuthNavigator() {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name="Login"      component={LoginScreen} />
      <AuthStack.Screen name="VerifyCode" component={VerifyCodeScreen} />
    </AuthStack.Navigator>
  );
}

// ─── Bottom Tabs ──────────────────────────────────────────────
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.bg.secondary,
          borderTopColor:  Colors.border.subtle,
          borderTopWidth:  0.5,
          height: 64,
          paddingBottom: 10,
        },
        tabBarActiveTintColor:   Colors.gold.default,
        tabBarInactiveTintColor: Colors.text.disabled,
        tabBarLabelStyle: { fontSize: 10, marginTop: 2 },
        tabBarIcon: ({ color, size, focused }) => {
          const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
            HomeTab:     focused ? 'home'           : 'home-outline',
            AgendaTab:   focused ? 'calendar'       : 'calendar-outline',
            ServicosTab: focused ? 'cut'            : 'cut-outline',
            PerfilTab:   focused ? 'person'         : 'person-outline',
          };
          return <Ionicons name={icons[route.name]} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen name="HomeTab"     component={HomeScreen}        options={{ title: 'Início' }} />
      <Tab.Screen name="AgendaTab"   component={AgendamentoScreen} options={{ title: 'Agenda' }} />
      <Tab.Screen name="ServicosTab" component={ServicosScreen}    options={{ title: 'Serviços' }} />
      <Tab.Screen name="PerfilTab"   component={PerfilScreen}      options={{ title: 'Perfil' }} />
    </Tab.Navigator>
  );
}

// ─── Drawer ───────────────────────────────────────────────────
function DrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawer {...props} />}
      screenOptions={{
        headerShown:         false,
        drawerPosition:      'right',
        drawerStyle:         { backgroundColor: Colors.bg.secondary, width: '76%' },
        overlayColor:        'rgba(0,0,0,0.75)',
        drawerActiveTintColor:   Colors.gold.default,
        drawerInactiveTintColor: Colors.text.muted,
      }}
    >
      <Drawer.Screen name="Tabs"       component={TabNavigator}    options={{ title: 'Início' }} />
      <Drawer.Screen name="QuemSomos"  component={QuemSomosScreen} options={{ title: 'Quem somos' }} />
      <Drawer.Screen name="Valores"    component={ValoresScreen}   options={{ title: 'Valores' }} />
      <Drawer.Screen name="Avaliações" component={AvaliacoesScreen} options={{ title: 'Avaliações' }} />
    </Drawer.Navigator>
  );
}

// ─── Root ─────────────────────────────────────────────────────
export default function Navigation() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
        {isAuthenticated ? (
          <RootStack.Screen name="Main" component={DrawerNavigator} />
        ) : (
          <RootStack.Screen name="Auth" component={AuthNavigator} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
