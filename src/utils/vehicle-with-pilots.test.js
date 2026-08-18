import { of } from "rxjs";
import { fetchWithCache } from "@react-mf/api";
import { getVehicleWithPilots } from "./vehicle-with-pilots.js";

jest.mock("@react-mf/api");

describe("getVehicleWithPilots", () => {
  beforeEach(() => {
    fetchWithCache.mockReset();
  });

  it("chains pilot fetches off the vehicle record", (done) => {
    fetchWithCache.mockImplementation((url) => {
      if (url.startsWith("vehicles/")) {
        return of({ id: "5", name: "Snowspeeder", pilots: [1] });
      }
      return of({ id: "1", name: "Luke Skywalker" });
    });
    getVehicleWithPilots("5").subscribe(({ vehicle, pilots }) => {
      expect(vehicle.name).toBe("Snowspeeder");
      expect(pilots.map((p) => p.name)).toEqual(["Luke Skywalker"]);
      done();
    });
  });

  it("skips the pilot round-trip when there are no pilots", (done) => {
    fetchWithCache.mockReturnValue(of({ id: "3", name: "AT-AT", pilots: [] }));
    getVehicleWithPilots("3").subscribe(({ pilots }) => {
      expect(pilots).toEqual([]);
      expect(fetchWithCache).toHaveBeenCalledTimes(1);
      done();
    });
  });
});
