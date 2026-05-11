import asyncio

from backend.seed_students import seed_students


def main() -> None:
    """Run demo student seeding.

    Intended usage:
      python -m backend.seed_db
    """
    inserted = asyncio.run(seed_students())
    print(f"Seed finished. Inserted {inserted} demo student(s).")


if __name__ == "__main__":
    main()


