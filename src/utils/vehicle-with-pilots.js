import { forkJoin, of } from "rxjs";
import { map, mergeMap } from "rxjs/operators";
import { fetchWithCache } from "@react-mf/api";

// Chained fetch: the vehicle record only carries pilot ids, so resolving a
// vehicle for display means a second round of requests for the pilot names.
export function getVehicleWithPilots(id) {
  return fetchWithCache(`vehicles/${id}/`).pipe(
    mergeMap((vehicle) =>
      vehicle.pilots && vehicle.pilots.length > 0
        ? forkJoin(
            vehicle.pilots.map((pilotId) =>
              fetchWithCache(`people/${pilotId}/`)
            )
          ).pipe(map((pilots) => ({ vehicle, pilots })))
        : of({ vehicle, pilots: [] })
    )
  );
}
