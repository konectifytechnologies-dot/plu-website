
import { MapPin, Building2, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useParams } from "react-router";
import { Link } from "react-router";
import DeleteProperty from "./DeleteProperty";

const PropertyCard = ({property}) => {
    const {role} = useParams()
   
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
      {/* Property Image */}
      <div className="relative h-48 overflow-hidden bg-slate-100 sm:h-52">
        {property.picture || property.image ? (
          <img
            src={property.picture || property.image}
            alt={property.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#F3F7FA]">
            <Building2
              size={52}
              strokeWidth={1.3}
              className="text-[#168FC5]/50"
            />
          </div>
        )}

        <div className="absolute left-3 font-figtree top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-medium text-[#071D2B] shadow-sm">
          {property.property_type || "Property"}
        </div>
      </div>

      {/* Property Details */}
      <div className="space-y-4 p-4 sm:p-5">
        <div className="min-w-0">
          <h3 className="truncate text-lg font-sans font-semibold text-[#071D2B]">
            {property.name}
          </h3>

          {property.location && (
            <p className="mt-2 flex items-start gap-2 text-sm text-slate-500">
              <MapPin
                size={16}
                className="mt-0.5 shrink-0 text-[#168FC5]"
              />
              <span className="line-clamp-2 font-figtree">{property.location}</span>
            </p>
          )}

          {property.number_of_units != null && (
            <p className="mt-2 text-sm text-slate-500 font-figtree">
              {property.number_of_units}{" "}
              {Number(property.number_of_units) === 1 ? "unit" : "units"}
            </p>
          )}
        </div>
          <div className="border-t border-slate-100 pt-4 ">
            <Button asChild
                className="flex-1 w-full border-slate-200 text-white hover:border-[#168FC5] hover:bg-sky-50 hover:text-[#168FC5]"
            >
                <Link to={`/account/${role}/property/${property.id}`}>View Property</Link>
            </Button>
        <div className="flex gap-3 pt-1">
          <Button
            asChild
            variant="outline"
            className="flex-1 border-slate-200 text-[#071D2B] hover:border-[#168FC5] hover:bg-sky-50 hover:text-[#168FC5]"
          >
            <Link to={`/account/${role}/create?property_id=${property.id}`}>
              <Pencil size={16} className="mr-2" />
              Edit
            </Link>
          </Button>

          <DeleteProperty propertyId={property.id} propertyName={property.name || "this property"} />
        </div>
          </div>
        
      </div>
    </article>
  );
};

export default PropertyCard;
