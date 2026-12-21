import { useState, useEffect } from 'react';
import { Plus, X, Trash2, Edit2, Layers } from 'lucide-react';
import { Dialog } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';




// --- Product Variants Manager Formik Component ---
export default function ProductVariantsManager({ values, setFieldValue, handleBlur, handleChange }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);

  // Directly access values.features from Formik context
  const features = values?.features || [];

  const handleSaveVariant = (variantData) => {
    let updatedFeatures;
    if (editingIndex !== null) {
      updatedFeatures = [...features];
      updatedFeatures[editingIndex] = variantData;
    } else {
      updatedFeatures = [...features, variantData];
    }

    // Mutate the Formik features array
    setFieldValue('features', updatedFeatures);
    closeDialog();
  };

  const handleEdit = (index) => {
    setEditingIndex(index);
    setIsDialogOpen(true);
  };

  const handleDelete = (index) => {
    const updatedFeatures = features.filter((_, i) => i !== index);
    setFieldValue('features', updatedFeatures);
  };

  const openNewDialog = () => {
    setEditingIndex(null);
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setEditingIndex(null);
  };

  return (
    <div className="w-full rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-border">
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-primary" />
          <h2 className="text-base font-semibold text-foreground">Product Variants / Features</h2>
        </div>
        <Button type="button" onClick={openNewDialog} size="sm" className="gap-1.5">
          <Plus className="h-4 w-4" />
          Add Option
        </Button>
      </div>

      {/* Variant List Display */}
      {features.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-6">
          No features added yet. (e.g., Size, Color, Material)
        </p>
      ) : (
        <div className="space-y-3">
          {features.map((variant, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3.5 bg-muted/40 rounded-lg border border-border"
            >
              <div className="space-y-1.5">
                <span className="text-sm font-semibold text-foreground">{variant.name}</span>
                <div className="flex flex-wrap gap-1.5">
                  {(variant.values || []).map((val, vIdx) => (
                    <span
                      key={vIdx}
                      className="inline-flex items-center px-2 py-0.5 rounded bg-background border border-border text-xs text-muted-foreground font-medium"
                    >
                      {val}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => handleEdit(index)}
                  className="h-8 w-8 text-muted-foreground hover:text-foreground"
                >
                  <Edit2 className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(index)}
                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Dialog Component */}
      <VariantDialog
        isOpen={isDialogOpen}
        onClose={closeDialog}
        onSave={handleSaveVariant}
        initialData={editingIndex !== null ? features[editingIndex] : null}
        handleBlur={handleBlur}
      />
    </div>
  );
}

function VariantDialog({ isOpen, onClose, onSave, initialData, handleBlur }) {
  const [name, setName] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [values, setValues] = useState([]);

  useEffect(() => {
    if (initialData) {
      setName(initialData.name || '');
      setValues(initialData.values || []);
    } else {
      setName('');
      setValues([]);
    }
    setInputValue('');
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleAddValue = () => {
    const trimmed = inputValue.trim();
    if (trimmed && !values.includes(trimmed)) {
      setValues([...values, trimmed]);
      setInputValue('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddValue();
    }
  };

  const handleRemoveValue = (indexToRemove) => {
    setValues(values.filter((_, idx) => idx !== indexToRemove));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || values.length === 0) return;
    onSave({ name: name.trim(), values });
  };

  return (
    <Dialog isOpen={isOpen} onClose={onClose}>
      <div className="flex items-center justify-between pb-3 border-b border-border">
        <h3 className="text-base font-semibold text-foreground">
          {initialData ? 'Edit Option' : 'Add Option'}
        </h3>
        <Button variant="ghost" size="icon" type="button" onClick={onClose} className="h-8 w-8 text-muted-foreground">
          <X className="h-4 w-4" />
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="variant-name">Option Name</Label>
          <Input
            id="variant-name"
            type="text"
            required
            placeholder="e.g. Size, Color, Material"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={handleBlur}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="variant-value-input">Option Values</Label>
          <div className="flex gap-2">
            <Input
              id="variant-value-input"
              type="text"
              placeholder="e.g. Red, XL, Cotton"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={handleBlur}
            />
            <Button type="button" variant="secondary" onClick={handleAddValue}>
              Add
            </Button>
          </div>

          {/* Value Tags */}
          <div className="flex flex-wrap gap-2 min-h-[44px] p-2 rounded-md border border-input bg-muted/20">
            {values.length === 0 ? (
              <span className="text-xs text-muted-foreground self-center px-1">
                Type a value and press Enter or Add
              </span>
            ) : (
              values.map((val, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 px-2.5 py-1 bg-background border border-border rounded-md text-xs font-medium text-foreground shadow-sm"
                >
                  {val}
                  <button
                    type="button"
                    onClick={() => handleRemoveValue(idx)}
                    className="text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))
            )}
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t border-border">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={!name.trim() || values.length === 0}>
            Done
          </Button>
        </div>
      </form>
    </Dialog>
  );
}