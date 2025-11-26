import React, { useState, useCallback } from 'react';
import { RefreshControl } from 'react-native';

const withRefresh = (WrappedComponent) => {
  return (props) => {
    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = useCallback(async () => {
      setRefreshing(true);
      try {
        if (props.loadData) {
          await props.loadData();
        }
      } catch (error) {
        console.error('Error refreshing data:', error);
      } finally {
        setRefreshing(false);
      }
    }, [props.loadData]);

    return (
      <WrappedComponent
        {...props}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#0000ff']} // Customize as needed
            tintColor="#0000ff"
          />
        }
      />
    );
  };
};

export default withRefresh;
