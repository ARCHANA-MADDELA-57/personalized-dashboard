import favoritesReducer, {
    toggleFavorite,
  } from "../redux/slices/favoritesSlice";
  
  describe(
    "favorites reducer",
    () => {
      test(
        "should add favorite",
        () => {
          const state =
            favoritesReducer(
              [],
              toggleFavorite({
                id: "1",
                title:
                  "Test",
              })
            );
  
          expect(
            state.length
          ).toBe(1);
        }
      );
  
      test(
        "should remove favorite",
        () => {
          const initial = [
            {
              id: "1",
              title:
                "Test",
            },
          ];
  
          const state =
            favoritesReducer(
              initial,
              toggleFavorite({
                id: "1",
              })
            );
  
          expect(
            state.length
          ).toBe(0);
        }
      );
    }
  );