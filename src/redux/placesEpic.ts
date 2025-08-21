import { ofType } from "redux-observable";
import { mergeMap, map, catchError, delay } from "rxjs/operators";
import { of } from "rxjs";
import { fetchPlaces, fetchPlacesSuccess, fetchPlacesError } from "./placesSlice";
import { mockPlaces } from "../data/mockPlaces";

export const placesEpic = (action$: any) =>
  action$.pipe(
    ofType(fetchPlaces.type),
    mergeMap(() =>
      of(mockPlaces).pipe(
        delay(500),
        map((data) => fetchPlacesSuccess(data)),
        catchError((err) => of(fetchPlacesError(err.message)))
      )
    )
  );
