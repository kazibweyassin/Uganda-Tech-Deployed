import React from 'react';
import ResourceCard from './ResourceCard';

const ResourceList = ({ resources, loading }) => {
  if (loading) {
    return (
      <div className="text-center py-10">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-uganda-green"></div>
        <p className="mt-2 text-gray-600">Loading resources...</p>
      </div>
    );
  }

  if (resources.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-600">No resources found.</p>
      </div>
    );
  }

  return (
    <ul className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {resources.map((resource) => (
        <ResourceCard key={resource.id} resource={resource} />
      ))}
    </ul>
  );
};

export default ResourceList;
