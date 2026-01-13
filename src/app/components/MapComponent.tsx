"use client";
import { useState } from "react";
import {
  GoogleMap,
  useLoadScript,
  MarkerF,
  InfoWindowF,
} from "@react-google-maps/api";

interface Props {
  longitude: number;
  latitude: number;
  zoom: number;
  API_KEY: string;
  data: any[];
}

function MapComponent({ longitude, latitude, zoom, API_KEY, data }: Props) {
  const initialCenter = { lat: latitude, lng: longitude };

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: API_KEY,
  });

  const [showInfo, setShowInfo] = useState("");

  const handleOpenInfo = (val: string) => {
    setShowInfo(val);
  };

  return (
    <div className="w-full h-[400px] mt-5">
      {isLoaded && (
        <GoogleMap
          options={{
            disableDefaultUI: true,
            zoomControl: true,
            clickableIcons: false,
            scrollwheel: false,
            mapId: "5d1b3d46e5fcc879",
          }}
          zoom={zoom}
          center={initialCenter}
          mapContainerStyle={{ width: "100%", height: "100%" }}
        >
          {data.map((marker) => {
            return (
              <MarkerF
                key={marker.name}
                options={{
                  icon: `pin-${marker.status}.png`,
                }}
                position={{
                  lat: marker.latlong[0],
                  lng: marker.latlong[1],
                }}
                onClick={() => handleOpenInfo(marker.name)}
              >
                {showInfo === marker.name ? (
                  <InfoWindowF>
                    <div className="font-sans text-xs w-full">
                      <h5 className="font-semibold text-sm mb-2">
                        {marker.name}
                      </h5>
                      <p>
                        <strong className="font-semibold">Total Claim</strong> :{" "}
                        {`${Number(marker.totalClaim).toLocaleString("id-ID", {
                          minimumFractionDigits: 0,
                        })}`}
                      </p>
                      <p className="mb-2">
                        <strong className="font-semibold">Total Visit</strong> :{" "}
                        {marker.totalVisitor} Visitor
                      </p>
                    </div>
                  </InfoWindowF>
                ) : null}
              </MarkerF>
            );
          })}
        </GoogleMap>
      )}
    </div>
  );
}

export default MapComponent;
