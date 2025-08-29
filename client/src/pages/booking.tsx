import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useStore } from "@/lib/store";
import { apiRequest } from "@/lib/queryClient";
import { insertBookingSchema } from "@shared/schema";
import type { Booking } from "@shared/schema";
import { z } from "zod";

const bookingFormSchema = insertBookingSchema.extend({
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),
  special_requests: z.string().optional(),
}).omit({ customer_id: true, restaurant_id: true });

type BookingFormData = z.infer<typeof bookingFormSchema>;

export default function BookingPage() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const currentCustomer = useStore(state => state.currentCustomer);

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      guests: 2,
      special_requests: "",
    },
  });

  const { data: bookings = [], isLoading } = useQuery<Booking[]>({
    queryKey: ['/api/bookings'],
  });

  const createBookingMutation = useMutation({
    mutationFn: async (data: BookingFormData) => {
      const bookingData = {
        ...data,
        customer_id: currentCustomer?.id || "demo-customer",
        restaurant_id: "default",
        date: new Date(`${data.date}T${data.time}:00`),
      };
      
      const response = await apiRequest('POST', '/api/bookings', bookingData);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Réservation confirmée",
        description: "Votre table a été réservée avec succès!",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ['/api/bookings'] });
    },
    onError: () => {
      toast({
        title: "Erreur",
        description: "Impossible de créer la réservation",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: BookingFormData) => {
    createBookingMutation.mutate(data);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-500/20 text-green-400';
      case 'pending': return 'bg-yellow-500/20 text-yellow-400';
      case 'cancelled': return 'bg-red-500/20 text-red-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="page-transition mx-4 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold gradient-text mb-4">Réservation Intelligente</h1>
        <p className="text-xl text-muted-foreground">Système de réservation optimisé par IA</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Booking Form */}
        <Card className="p-8 border border-border">
          <h2 className="text-2xl font-bold mb-6">Nouvelle Réservation</h2>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Date</FormLabel>
                      <FormControl>
                        <Input 
                          type="date" 
                          {...field} 
                          className="bg-input border border-border"
                          data-testid="input-booking-date"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="time"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Heure</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-input border border-border" data-testid="select-booking-time">
                            <SelectValue placeholder="Choisir l'heure" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="19:00">19:00</SelectItem>
                          <SelectItem value="19:30">19:30</SelectItem>
                          <SelectItem value="20:00">20:00</SelectItem>
                          <SelectItem value="20:30">20:30</SelectItem>
                          <SelectItem value="21:00">21:00</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <FormField
                control={form.control}
                name="guests"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre d'invités</FormLabel>
                    <Select onValueChange={(value) => field.onChange(parseInt(value))} value={field.value?.toString()}>
                      <FormControl>
                        <SelectTrigger className="bg-input border border-border" data-testid="select-booking-guests">
                          <SelectValue placeholder="Nombre de personnes" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="1">1 personne</SelectItem>
                        <SelectItem value="2">2 personnes</SelectItem>
                        <SelectItem value="3">3 personnes</SelectItem>
                        <SelectItem value="4">4 personnes</SelectItem>
                        <SelectItem value="5">5+ personnes</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="special_requests"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Préférences spéciales</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Allergies, demandes particulières..."
                        className="bg-input border border-border h-24"
                        data-testid="textarea-special-requests"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-primary to-yellow-600 text-primary-foreground py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform duration-300"
                disabled={createBookingMutation.isPending}
                data-testid="button-submit-booking"
              >
                {createBookingMutation.isPending ? 'Confirmation...' : 'Confirmer la Réservation'}
              </Button>
            </form>
          </Form>
        </Card>

        {/* Current Bookings */}
        <Card className="p-8 border border-border">
          <h2 className="text-2xl font-bold mb-6">Réservations Actuelles</h2>
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="bg-muted rounded-xl h-24 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  Aucune réservation en cours
                </div>
              ) : (
                bookings.map((booking) => (
                  <Card key={booking.id} className="bg-muted p-4 border border-border">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-semibold" data-testid={`text-booking-date-${booking.id}`}>
                          {new Date(booking.date).toLocaleDateString()} - {new Date(booking.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </h4>
                        <p className="text-muted-foreground" data-testid={`text-booking-details-${booking.id}`}>
                          {booking.guests} invité{booking.guests > 1 ? 's' : ''} • Table {booking.table_number || 'TBD'}
                        </p>
                      </div>
                      <Badge 
                        className={getStatusColor(booking.status)}
                        data-testid={`badge-booking-status-${booking.id}`}
                      >
                        {booking.status === 'confirmed' ? 'Confirmée' : 
                         booking.status === 'pending' ? 'En attente' : 
                         'Annulée'}
                      </Badge>
                    </div>
                    <div className="flex space-x-2 mt-3">
                      <Button 
                        variant="secondary" 
                        size="sm" 
                        className="flex-1"
                        data-testid={`button-modify-booking-${booking.id}`}
                      >
                        Modifier
                      </Button>
                      <Button 
                        variant="destructive" 
                        size="sm" 
                        className="flex-1"
                        data-testid={`button-cancel-booking-${booking.id}`}
                      >
                        Annuler
                      </Button>
                    </div>
                  </Card>
                ))
              )}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
