'use client'

import React, { useState, useRef, useEffect } from 'react';
import { useField } from '@payloadcms/ui';
import { SketchPicker, type ColorResult } from 'react-color';

export const ColorPickerField: React.FC<{
  path: string;
  label?: string;
  required?: boolean;
}> = (props) => {
  const { path, label: propLabel, required } = props;
  const { value, setValue } = useField<string>({ path });
  const [showPicker, setShowPicker] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);

  // Extract the field name from the path (handles array paths like "banners.1.overlayColor")
  const getFieldNameFromPath = (fieldPath: string): string => {
    // Split by dots and get the last part (the actual field name)
    const parts = fieldPath.split('.');
    return parts[parts.length - 1];
  };

  // Manually map field names to display labels
  const getDisplayLabel = (fieldPath: string) => {
  const fieldName = getFieldNameFromPath(fieldPath);

  // Always prefer the label passed from Payload
  if (propLabel) return propLabel;

  // Fallback: if you have some hardcoded mappings
  const labelMap: Record<string, string> = {
    titleSubtitleColor: 'Title & Subtitle Color',
    overlayColor: 'Overlay Color',
  };

  return labelMap[fieldName] || fieldName;
};


  const displayLabel = getDisplayLabel(path);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
        setShowPicker(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div style={{ marginBottom: '1.5rem', position: 'relative' }}>
      <label style={{ 
        display: 'block', 
        marginBottom: '0.5rem',
        fontWeight: 500,
        color: '#374151',
        fontSize: '14px',
      }}>
        {displayLabel}
        {required && <span style={{ color: '#ef4444', marginLeft: '4px' }}>*</span>}
      </label>
      
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          cursor: 'pointer',
          padding: '0.5rem',
          border: '1px solid #d1d5db',
          borderRadius: '0.375rem',
          width: 'fit-content',
          backgroundColor: '#f9fafb',
          transition: 'all 0.2s ease'
        }}
        onClick={() => setShowPicker(!showPicker)}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#f3f4f6';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#f9fafb';
        }}
      >
        <div
          style={{
            width: '30px',
            height: '30px',
            backgroundColor: value || '#ffffff',
            border: '1px solid #9ca3af',
            borderRadius: '4px',
            boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)'
          }}
        />
        <span style={{ 
          fontFamily: 'monospace',
          color: '#4b5563',
          fontSize: '14px'
        }}>
          {value || 'Select color'}
        </span>
      </div>

      {showPicker && (
        <div 
          ref={pickerRef}
          style={{ 
            position: 'absolute', 
            zIndex: 1000,
            top: '100%',
            left: 0,
            marginTop: '0.5rem'
          }}
        >
          <SketchPicker
            color={value || '#ffffff'}
            onChange={(color: ColorResult) => setValue(color.hex)}
            disableAlpha={true}
          />
        </div>
      )}
    </div>
  );
};