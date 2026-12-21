
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { CreditCard, Loader2 } from 'lucide-react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useDisclosure } from '@mantine/hooks';
import axios from '@/lib/axios';
import Submitbtn from '@/components/reusable/submitbtn';
import useQueryParams from '@/hooks/useSearchParams';
import Notiflix from 'notiflix';





export default function AddPaymentIntegrationDialog({ initialData }) {
  const isEditMode = Boolean(initialData);
  const { params } = useQueryParams();
  const queryClient = useQueryClient();


  const [selectedProviderId, setSelectedProviderId] = useState(
    isEditMode ? initialData.provider_id : ''
  );
  const [description, setDescription] = useState(isEditMode ? initialData.description : '');
  const [metaDataValues, setMetaDataValues] = useState(isEditMode ? initialData.meta_data || {} : {});
  const [open, handlers] = useDisclosure(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null); 

  const siteId = isEditMode ? initialData.id : params?.siteid;
  const text = isEditMode ? 'Edit Payment Method' : 'Add Payment Method';
  const btntext = isEditMode ? 'Save Changes' : 'Add Payment Method';

  // Fetch payment providers
  const { data: providers, isLoading: providersLoading } = useQuery({
    queryKey: ['PROVIDERS'],
    queryFn: async () => {
      const { data } = await axios.get('/api/v2/payment_providers');
      return data;
    },
  });

  const selectedProvider = providers ? providers.find((p) => p.id === selectedProviderId) : null;

  // Format array keys like "public_key" to "Public Key" for labels
  const formatLabel = (key) => {
    return key
      .replace(/_/g, ' ')
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  const handleProviderSelect = (providerId) => {
    setSelectedProviderId(providerId);
    setError(null);

    const provider = providers?.find((p) => p.id === providerId);

    // If required_details is an array of strings e.g. ["public_key", "secret"]
    if (provider && Array.isArray(provider.required_details)) {
      const initialMeta = {};
      provider.required_details.forEach((key) => {
        initialMeta[key] = '';
      });
      setMetaDataValues(initialMeta);
    } else {
      setMetaDataValues({});
    }
  };

  const handleMetaInputChange = (key, value) => {
    setMetaDataValues((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSubmit = async () => {
    setError(null);

    if (!selectedProviderId) {
      setError('Please select a payment method.');
      return;
    }

    // Validate that all required_details array fields are filled
    if (selectedProvider && Array.isArray(selectedProvider.required_details)) {
      for (const key of selectedProvider.required_details) {
        if (!metaDataValues[key]?.trim()) {
          setError(`Please fill in the "${formatLabel(key)}" field.`);
          return;
        }
      }
    }

    try {
      setLoading(true);

      const hasMetaData = Object.keys(metaDataValues).length > 0;
      const finalMetaData = hasMetaData ? metaDataValues : {};

      const payload = {
        provider_id: selectedProviderId,
        description: description ? description.trim() : '',
        meta_data: finalMetaData,
      };
      const url = isEditMode
        ? `/api/v2/shop/payment_integrations/${siteId}`
        : `/api/v2/shop/payment_integrations/${siteId}`;
      const method = isEditMode ? 'patch' : 'post';

      const { data } = await axios({ method, url, data: payload });

      if (data.code === 3) {
        setError(data.error);
      } else {
        Notiflix.Notify.success(data.message || 'Payment integration saved successfully.', {
          position: 'center-top',
        });
        queryClient.invalidateQueries(['PAYMENT_INTEGRATIONS', { id: params?.siteid }]);
        handlers.toggle();

        if (!isEditMode) {
          setSelectedProviderId('');
          setDescription('');
          setMetaDataValues({});
        }
      }
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Failed to save payment method.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => handlers.toggle()}>
      <DialogTrigger asChild>
        <Button>{text}</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl font-bold">
            <CreditCard className="h-5 w-5 text-primary" />
            {text}
          </DialogTitle>
          <DialogDescription>
            Select a payment provider and enter the required API keys or credentials.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={(e) => e.preventDefault()} className="space-y-4 py-2">
          {error && (
            <div className="p-3 text-xs bg-destructive/15 text-destructive border border-destructive/20 rounded-md font-medium">
              {error}
            </div>
          )}

          {/* Payment Method Selector */}
          <div className="space-y-1.5 w-full">
            <Label htmlFor="provider-select" className="text-sm font-semibold">
              Payment Provider <span className="text-destructive">*</span>
            </Label>
            {providers && (
              <Select
                value={selectedProviderId}
                onValueChange={handleProviderSelect}
                disabled={loading || providersLoading}
              >
                <SelectTrigger id="provider-select" className="w-full">
                  <SelectValue placeholder="Choose a provider..." />
                </SelectTrigger>
                <SelectContent>
                  {providers.map((provider) => (
                    <SelectItem key={provider.id} value={provider.id}>
                      {provider.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>

          {/* Dynamic Required Details Inputs */}
          {selectedProvider &&
            Array.isArray(selectedProvider.required_details) &&
            selectedProvider.required_details.length > 0 && (
              <div className="space-y-3 pt-2 border-t border-border">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  {selectedProvider.name} Credentials
                </p>

                {selectedProvider.required_details.map((key) => (
                  <div key={key} className="space-y-1.5">
                    <Label htmlFor={`meta-${key}`} className="text-sm font-semibold">
                      {formatLabel(key)} <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id={`meta-${key}`}
                      type={
                        key.toLowerCase().includes('secret') || key.toLowerCase().includes('key')
                          ? 'password'
                          : 'text'
                      }
                      placeholder={`Enter ${formatLabel(key)}`}
                      value={metaDataValues[key] || ''}
                      onChange={(e) => handleMetaInputChange(key, e.target.value)}
                      disabled={loading}
                      required
                    />
                  </div>
                ))}
              </div>
            )}

          {/* Customer Description */}
          <div className="space-y-1.5 pt-2 border-t border-border">
            <Label htmlFor="integration-description" className="text-sm font-semibold">
              Customer Instructions / Description{' '}
              <span className="text-xs text-muted-foreground font-normal">(Optional)</span>
            </Label>
            <Textarea
              id="integration-description"
              placeholder="e.g. Pay via card, M-Pesa, or bank transfer at checkout."
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={loading}
              className="resize-none text-sm"
            />
          </div>

          <DialogFooter className="pt-4 border-t border-border flex items-center justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => handlers.toggle()}
              disabled={loading}
            >
              Cancel
            </Button>
            <Submitbtn text={btntext} type="button" btnfn={handleSubmit} loading={loading} />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}