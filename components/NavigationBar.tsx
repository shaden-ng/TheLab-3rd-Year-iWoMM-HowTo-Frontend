import * as React from 'react';
import { BottomNavigation, Text } from 'react-native-paper';

const ProfileRoute = () => <Text>Profile</Text>;

const ThemeRoute = () => <Text>Themes</Text>;

const SettingsRoute = () => <Text>Settings</Text>

const NavigationBar = () => {
  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: 'profile', title: 'Profile', focusedIcon: 'account-badge', unfocusedIcon: 'account-badge-outline'},
    { key: 'themes', title: 'Search By Theme', focusedIcon: 'clipboard-text-search', unfocusedIcon: 'clipboard-text-search-outline' },
    { key: 'settings', title: 'Settings', unfocusedIcon: 'settings', focusedIcon: 'player-settings' },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    profile: ProfileRoute,
    themes: ThemeRoute,
    settings: SettingsRoute
  });

  return (
    <BottomNavigation
      navigationState={{ index, routes }}
      onIndexChange={setIndex}
      renderScene={renderScene}
    />
  );
};

export default NavigationBar;